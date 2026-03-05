import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Sequelize } from "sequelize-typescript";
import { Op, literal } from "sequelize";
import { TrainingSession } from "../../database/models/training-session.model";
import { PracticeResult } from "../../database/models/practice-result.model";
import { SubmitTrainingResultDto } from "./dto/submit-training-result.dto";
import { UserService } from "../user/user.service";

@Injectable()
export class StatisticsService {
  constructor(
    @InjectModel(TrainingSession)
    private trainingSessionModel: typeof TrainingSession,
    @InjectModel(PracticeResult)
    private practiceResultModel: typeof PracticeResult,
    private sequelize: Sequelize,
    private readonly userService: UserService,
  ) {}

  async saveTrainingResult(userId: string, dto: SubmitTrainingResultDto) {
    const startedAt = new Date(dto.startedAt);
    const completedAt = new Date(dto.completedAt);
    const durationMs = dto.completedAt - dto.startedAt;

    return this.sequelize.transaction(async (transaction) => {
      const session = await this.trainingSessionModel.create(
        {
          userId,
          trainingId: dto.trainingId,
          startedAt,
          completedAt,
          durationMs,
          practiceCount: dto.practiceResults.length,
        },
        { transaction },
      );

      const practiceRows = dto.practiceResults.map((pr) => {
        const row: any = {
          trainingSessionId: session.id,
          userId,
          practiceType: pr.type,
          practiceIndex: pr.index,
          completedAt: new Date(pr.completedAt),
        };

        if (pr.type === "simon" && pr.simon) {
          row.simonEffectMs = pr.simon.simonEffectMs ?? null;
          row.accuracyPercent = pr.simon.accuracyPercent ?? null;
          row.averageRtMs = pr.simon.averageRtMs ?? null;
          row.correctCount = pr.simon.correctCount ?? null;
          row.totalTrials = pr.simon.totalTrials ?? null;
          row.resultData = pr.simon;
        } else if (pr.type === "antisaccade" && pr.antisaccade) {
          row.accuracyPercent = pr.antisaccade.accuracyPercent ?? null;
          row.averageRtMs = pr.antisaccade.averageRtMs ?? null;
          row.correctCount = pr.antisaccade.correctCount ?? null;
          row.totalTrials = pr.antisaccade.totalTrials ?? null;
          row.resultData = pr.antisaccade;
        } else if (pr.type === "reactionTime" && pr.reactionTime) {
          row.averageRtMs = pr.reactionTime.averageRtMs ?? null;
          row.totalTrials = pr.reactionTime.totalTrials ?? null;
          row.resultData = pr.reactionTime;
        } else if (pr.type === "breathing") {
          row.resultData = {
            breathingSlug: pr.breathingSlug,
            totalRounds: pr.totalRounds,
          };
        }

        return row;
      });

      await this.practiceResultModel.bulkCreate(practiceRows, { transaction });

      // Update streak and XP
      await this.userService.updateStreak(userId, transaction);
      await this.userService.addXp(userId, 10, transaction);

      return { success: true, sessionId: session.id };
    });
  }

  async getSimonHistory(userId: string, limit: number = 50) {
    const results = await this.practiceResultModel.findAll({
      where: { userId, practiceType: "simon" },
      order: [["completedAt", "DESC"]],
      limit,
      attributes: [
        "completedAt",
        "simonEffectMs",
        "accuracyPercent",
        "averageRtMs",
      ],
    });

    return results.map((r) => ({
      date: r.completedAt.toISOString().slice(0, 10),
      completedAt: r.completedAt.toISOString(),
      simonEffectMs: r.simonEffectMs,
      accuracyPercent: r.accuracyPercent,
      averageRtMs: r.averageRtMs,
    }));
  }

  async getSummary(userId: string, weeks: number = 8) {
    // Total sessions
    const totalSessions = await this.trainingSessionModel.count({
      where: { userId },
    });

    // Weekly progress (last N weeks)
    const weeksAgo = new Date();
    weeksAgo.setDate(weeksAgo.getDate() - weeks * 7);

    const weeklyResults = await this.practiceResultModel.findAll({
      where: {
        userId,
        completedAt: { [Op.gte]: weeksAgo },
        practiceType: { [Op.in]: ["simon", "antisaccade", "reactionTime"] },
      },
      order: [["completedAt", "ASC"]],
      attributes: ["practiceType", "completedAt", "averageRtMs", "accuracyPercent"],
    });

    // Group by week
    const weeklyProgress: Record<string, { avgRt: number[]; accuracy: number[] }> = {};
    for (const r of weeklyResults) {
      const weekStart = new Date(r.completedAt);
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      const weekKey = weekStart.toISOString().slice(0, 10);
      if (!weeklyProgress[weekKey]) {
        weeklyProgress[weekKey] = { avgRt: [], accuracy: [] };
      }
      if (r.averageRtMs != null) weeklyProgress[weekKey].avgRt.push(r.averageRtMs);
      if (r.accuracyPercent != null) weeklyProgress[weekKey].accuracy.push(r.accuracyPercent);
    }

    const weeklyData = Object.entries(weeklyProgress).map(([week, data]) => ({
      week,
      avgRt: data.avgRt.length > 0 ? Math.round(data.avgRt.reduce((a, b) => a + b, 0) / data.avgRt.length) : null,
      avgAccuracy: data.accuracy.length > 0 ? Math.round(data.accuracy.reduce((a, b) => a + b, 0) / data.accuracy.length) : null,
    }));

    // Best results per practice type
    const bestByType: Record<string, any> = {};
    for (const type of ["simon", "antisaccade", "reactionTime"]) {
      const best = await this.practiceResultModel.findOne({
        where: { userId, practiceType: type, averageRtMs: { [Op.ne]: null } },
        order: [["averageRtMs", "ASC"]],
        attributes: ["practiceType", "averageRtMs", "accuracyPercent", "completedAt"],
      });
      if (best) {
        bestByType[type] = {
          averageRtMs: best.averageRtMs,
          accuracyPercent: best.accuracyPercent,
          completedAt: best.completedAt.toISOString(),
        };
      }
    }

    // Streak/level
    const user = await this.userService.getUserWithStreak(userId);

    return {
      totalSessions,
      weeklyProgress: weeklyData,
      bestByType,
      currentStreak: user?.streak?.currentStreak ?? 0,
      longestStreak: user?.streak?.longestStreak ?? 0,
      brainLevel: user?.streak?.brainLevel ?? 1,
      totalXp: user?.streak?.totalXp ?? 0,
    };
  }
}

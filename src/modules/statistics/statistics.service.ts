import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Sequelize } from "sequelize-typescript";
import { TrainingSession } from "../../database/models/training-session.model";
import { PracticeResult } from "../../database/models/practice-result.model";
import { SubmitTrainingResultDto } from "./dto/submit-training-result.dto";

@Injectable()
export class StatisticsService {
  constructor(
    @InjectModel(TrainingSession)
    private trainingSessionModel: typeof TrainingSession,
    @InjectModel(PracticeResult)
    private practiceResultModel: typeof PracticeResult,
    private sequelize: Sequelize,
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
        } else if (pr.type === "breathing") {
          row.resultData = {
            breathingSlug: pr.breathingSlug,
            totalRounds: pr.totalRounds,
          };
        }

        return row;
      });

      await this.practiceResultModel.bulkCreate(practiceRows, { transaction });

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
}

import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { EUserStatus, User } from "../../database/models/user.model";
import { UserStreak } from "../../database/models/user-streak.model";
import { Transaction } from "sequelize";

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
    @InjectModel(UserStreak)
    private userStreakModel: typeof UserStreak,
  ) {}

  getWhere(userId: string) {
    const where: any = { userId };

    return where;
  }

  getInclude() {
    return [
    ];
  }

  getNextStatus(user: User): EUserStatus {
    if (user.status === EUserStatus.buyerStart) {
        return EUserStatus.buyer
    }
    if (user.status === EUserStatus.premiumStart) {
        return EUserStatus.premium
    }
    return user.status
  }

  async getUser(
    userId: string,
    transaction?: Transaction
  ): Promise<User> {
    const where = this.getWhere(userId);
    const include = this.getInclude();

    const data = await this.userModel.findOne({
      where,
      include,
      transaction
    });
    return data;
  }

  async getUserWithStreak(userId: string, transaction?: Transaction): Promise<User> {
    return this.userModel.findOne({
      where: { id: userId },
      include: [{ model: UserStreak, as: 'streak' }],
      transaction,
    });
  }

  async updateStatus(status: EUserStatus, userId: string | string[], transaction?: Transaction) {
    await this.userModel.update(
        { status },
        { where: { id: userId }, transaction }
    )
  }

  async getOrCreateStreak(userId: string, transaction?: Transaction): Promise<UserStreak> {
    const [streak] = await this.userStreakModel.findOrCreate({
      where: { userId },
      defaults: { userId, currentStreak: 0, longestStreak: 0, brainLevel: 1, totalXp: 0 },
      transaction,
    });
    return streak;
  }

  async updateStreak(userId: string, transaction?: Transaction): Promise<UserStreak> {
    const streak = await this.getOrCreateStreak(userId, transaction);
    const today = new Date().toISOString().slice(0, 10);

    if (streak.lastActivityDate === today) {
      return streak;
    }

    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

    if (streak.lastActivityDate === yesterday) {
      streak.currentStreak += 1;
    } else {
      streak.currentStreak = 1;
    }

    if (streak.currentStreak > streak.longestStreak) {
      streak.longestStreak = streak.currentStreak;
    }

    streak.lastActivityDate = today;
    await streak.save({ transaction });
    return streak;
  }

  async addXp(userId: string, amount: number, transaction?: Transaction): Promise<{ level: number; totalXp: number; leveledUp: boolean }> {
    const streak = await this.getOrCreateStreak(userId, transaction);
    const oldLevel = streak.brainLevel;
    streak.totalXp += amount;
    streak.brainLevel = this.calculateLevel(streak.totalXp);
    await streak.save({ transaction });

    return {
      level: streak.brainLevel,
      totalXp: streak.totalXp,
      leveledUp: streak.brainLevel > oldLevel,
    };
  }

  calculateLevel(totalXp: number): number {
    // Level N requires N*(N-1)*25 cumulative XP
    // Level 1 = 0 XP, Level 2 = 50 XP, Level 3 = 150 XP, Level 4 = 300 XP, ...
    let level = 1;
    let cumulativeXp = 0;
    while (true) {
      const nextLevelXp = (level + 1) * level * 25;
      if (nextLevelXp > totalXp) break;
      cumulativeXp = nextLevelXp;
      level++;
    }
    return level;
  }
}

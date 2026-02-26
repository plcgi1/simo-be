import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { User } from "./user.model";
import { TrainingSession } from "./training-session.model";

@Table({ tableName: "practice_results", timestamps: true, updatedAt: false })
export class PracticeResult extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @ForeignKey(() => TrainingSession)
  @Column({ type: DataType.UUID, allowNull: false })
  trainingSessionId: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, allowNull: false })
  userId: string;

  @Column({ type: DataType.STRING, allowNull: false })
  practiceType: string; // 'simon' | 'breathing' | 'antisaccade'

  @Column({ type: DataType.INTEGER, allowNull: false })
  practiceIndex: number;

  @Column({ type: DataType.DATE, allowNull: false })
  completedAt: Date;

  @Column({ type: DataType.FLOAT, allowNull: true })
  simonEffectMs: number | null;

  @Column({ type: DataType.FLOAT, allowNull: true })
  accuracyPercent: number | null;

  @Column({ type: DataType.FLOAT, allowNull: true })
  averageRtMs: number | null;

  @Column({ type: DataType.INTEGER, allowNull: true })
  correctCount: number | null;

  @Column({ type: DataType.INTEGER, allowNull: true })
  totalTrials: number | null;

  @Column({ type: DataType.JSONB, allowNull: true })
  resultData: any;

  @BelongsTo(() => TrainingSession)
  trainingSession: TrainingSession;

  @BelongsTo(() => User)
  user: User;
}

import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
  HasMany,
} from "sequelize-typescript";
import { User } from "./user.model";
import { Training } from "./training.model";
import { PracticeResult } from "./practice-result.model";

@Table({ tableName: "training_sessions", timestamps: true })
export class TrainingSession extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, allowNull: false })
  userId: string;

  @ForeignKey(() => Training)
  @Column({ type: DataType.UUID, allowNull: false })
  trainingId: string;

  @Column({ type: DataType.DATE, allowNull: false })
  startedAt: Date;

  @Column({ type: DataType.DATE, allowNull: false })
  completedAt: Date;

  @Column({ type: DataType.INTEGER, allowNull: false })
  durationMs: number;

  @Column({ type: DataType.INTEGER, allowNull: false })
  practiceCount: number;

  @BelongsTo(() => User)
  user: User;

  @BelongsTo(() => Training)
  training: Training;

  @HasMany(() => PracticeResult)
  practiceResults: PracticeResult[];
}

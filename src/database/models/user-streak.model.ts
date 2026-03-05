import {
  Column,
  DataType,
  Model,
  Table,
  ForeignKey,
  BelongsTo,
} from "sequelize-typescript";
import { User } from "./user.model";

@Table({ tableName: "user_streaks", timestamps: true })
export class UserStreak extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @ForeignKey(() => User)
  @Column({ type: DataType.UUID, allowNull: false, unique: true })
  userId: string;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  currentStreak: number;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  longestStreak: number;

  @Column({ type: DataType.DATEONLY, allowNull: true })
  lastActivityDate: string | null;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 1 })
  brainLevel: number;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 0 })
  totalXp: number;

  @BelongsTo(() => User)
  user: User;
}

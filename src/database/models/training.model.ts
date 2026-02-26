import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: "trainings", timestamps: true })
export class Training extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @Column({ type: DataType.STRING, allowNull: false })
  type: string; // 'free' | 'premium'

  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  slug: string;

  @Column({ type: DataType.JSONB, allowNull: false })
  name: { i18n: { en: string; ru: string } };

  @Column({ type: DataType.JSONB, allowNull: false })
  description: { i18n: { en: string; ru: string } };

  @Column({ type: DataType.STRING })
  icon: string;

  @Column({ type: DataType.ARRAY(DataType.UUID) })
  practices: string[];
}

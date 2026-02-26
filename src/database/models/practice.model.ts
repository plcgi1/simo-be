import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({ tableName: "practices", timestamps: true })
export class Practice extends Model {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @Column({ type: DataType.STRING, allowNull: false })
  type: string; // 'breathing' | 'antisaccade' | 'simon'

  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  slug: string;

  @Column({ type: DataType.JSONB, allowNull: false })
  name: { i18n: { en: string; ru: string } };

  @Column({ type: DataType.JSONB, allowNull: false })
  description: { i18n: { en: string; ru: string } };

  @Column({ type: DataType.JSONB })
  settings: any;

  @Column({ type: DataType.STRING })
  icon: string;

  toResponse() {
    return {
      slug: this.slug,
      type: this.type,
      name: this.name,
      description: this.description,
      settings: this.settings,
      icon: this.icon,
    };
  }
}

import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Training } from "../../database/models/training.model";
import { Practice } from "../../database/models/practice.model";

@Injectable()
export class TrainingService {
  constructor(
    @InjectModel(Training)
    private trainingModel: typeof Training,
    @InjectModel(Practice)
    private practiceModel: typeof Practice,
  ) {}

  async getAll() {
    const trainings = await this.trainingModel.findAll({
      order: [["createdAt", "ASC"]],
    });
    const practices = await this.practiceModel.findAll();

    const practiceMap = new Map(practices.map((p) => [p.id, p]));

    return trainings.map((training) => {
      const resolved = (training.practices || [])
        .map((id) => {
          const practice = practiceMap.get(id);
          return practice ? practice.toResponse() : null;
        })
        .filter(Boolean);

      return {
        id: training.id,
        slug: training.slug,
        type: training.type,
        name: training.name,
        description: training.description,
        icon: training.icon,
        practices: resolved,
      };
    });
  }
}

import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { Training } from "../../database/models/training.model";
import { Practice } from "../../database/models/practice.model";
import { User } from "../../database/models/user.model";
import { TrainingController } from "./training.controller";
import { TrainingService } from "./training.service";

@Module({
  imports: [SequelizeModule.forFeature([Training, Practice, User])],
  controllers: [TrainingController],
  providers: [TrainingService],
  exports: [TrainingService],
})
export class TrainingModule {}

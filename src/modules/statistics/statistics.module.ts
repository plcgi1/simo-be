import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { TrainingSession } from "../../database/models/training-session.model";
import { PracticeResult } from "../../database/models/practice-result.model";
import { User } from "../../database/models/user.model";
import { StatisticsController } from "./statistics.controller";
import { StatisticsService } from "./statistics.service";
import { UserModule } from "../user/user.module";

@Module({
  imports: [
    SequelizeModule.forFeature([TrainingSession, PracticeResult, User]),
    UserModule,
  ],
  controllers: [StatisticsController],
  providers: [StatisticsService],
  exports: [StatisticsService],
})
export class StatisticsModule {}

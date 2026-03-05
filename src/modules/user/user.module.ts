import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { User } from "../../database/models/user.model";
import { UserStreak } from "../../database/models/user-streak.model";
import { UserService } from "./user.service";
import { UserController } from "./user.controller";

@Module({
  imports: [
    SequelizeModule.forFeature([User, UserStreak]),
  ],
  controllers: [UserController],
  providers: [UserService],
  // Экспортируем сервис, если захотим использовать его в других модулях (например, Breathing)
  exports: [UserService],
})
export class UserModule {}

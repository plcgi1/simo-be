import { Controller, Get, UseGuards } from "@nestjs/common";
import { TelegramAuthGuard } from "../../common/guards/telegram-auth.guard";
import { GetUser } from "../../common/decorators/user.decorator";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { User } from "../../database/models/user.model";
import { UserService } from "./user.service";

@ApiTags("user")
@Controller("user")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({ summary: "Получение данных о текущем пользователе" })
  @ApiResponse({ status: 200, description: "" })
  @UseGuards(TelegramAuthGuard)
  @Get("me")
  async getUser(
    @GetUser() user: User,
  ) {
    const userWithStreak = await this.userService.getUserWithStreak(user.id);
    return {
      id: userWithStreak.id,
      status: userWithStreak.status,
      currentStreak: userWithStreak.streak?.currentStreak ?? 0,
      longestStreak: userWithStreak.streak?.longestStreak ?? 0,
      lastActivityDate: userWithStreak.streak?.lastActivityDate ?? null,
      brainLevel: userWithStreak.streak?.brainLevel ?? 1,
      totalXp: userWithStreak.streak?.totalXp ?? 0,
    };
  }
}

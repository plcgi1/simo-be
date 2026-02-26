import { Controller, Get, UseGuards } from "@nestjs/common";
import { TelegramAuthGuard } from "../../common/guards/telegram-auth.guard";
import { TrainingService } from "./training.service";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags("training")
@Controller("trainings")
export class TrainingController {
  constructor(private readonly trainingService: TrainingService) {}

  @ApiOperation({ summary: "Список тренировок с практиками" })
  @ApiResponse({ status: 200, description: "Массив тренировок" })
  @UseGuards(TelegramAuthGuard)
  @Get()
  async getAll() {
    return this.trainingService.getAll();
  }
}

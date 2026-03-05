import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  UseGuards,
} from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { TelegramAuthGuard } from "../../common/guards/telegram-auth.guard";
import { GetUser } from "../../common/decorators/user.decorator";
import { StatisticsService } from "./statistics.service";
import { SubmitTrainingResultDto } from "./dto/submit-training-result.dto";
import { SimonHistoryQueryDto } from "./dto/simon-history-query.dto";
import { GetSummaryDto } from "./dto/get-summary.dto";

@ApiTags("statistics")
@Controller("statistics")
@UseGuards(TelegramAuthGuard)
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @ApiOperation({ summary: "Сохранить результат тренировки" })
  @ApiResponse({ status: 201, description: "Результат сохранён" })
  @Post("training-result")
  async submitTrainingResult(
    @GetUser("id") userId: string,
    @Body() dto: SubmitTrainingResultDto,
  ) {
    return this.statisticsService.saveTrainingResult(userId, dto);
  }

  @ApiOperation({ summary: "История тестов Симона" })
  @ApiResponse({ status: 200, description: "Массив результатов Simon" })
  @Get("simon-history")
  async getSimonHistory(
    @GetUser("id") userId: string,
    @Query() query: SimonHistoryQueryDto,
  ) {
    return this.statisticsService.getSimonHistory(userId, query.limit);
  }

  @ApiOperation({ summary: "Сводная статистика пользователя" })
  @ApiResponse({ status: 200, description: "Сводка: сессии, прогресс, стрик, уровень" })
  @Get("summary")
  async getSummary(
    @GetUser("id") userId: string,
    @Query() query: GetSummaryDto,
  ) {
    return this.statisticsService.getSummary(userId, query.weeks);
  }
}

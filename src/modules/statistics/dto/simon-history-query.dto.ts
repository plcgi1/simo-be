import { IsOptional, IsNumber, Min, Max } from "class-validator";

export class SimonHistoryQueryDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 50;
}

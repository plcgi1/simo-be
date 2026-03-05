import { IsOptional, IsNumber, Min, Max } from "class-validator";

export class GetSummaryDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(52)
  weeks?: number = 8;
}

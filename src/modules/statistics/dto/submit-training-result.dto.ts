import {
  IsUUID,
  IsNumber,
  IsArray,
  IsString,
  IsOptional,
  ValidateNested,
  IsObject,
  Min,
} from "class-validator";
import { Type } from "class-transformer";

class PracticeResultDto {
  @IsString()
  type: string; // 'simon' | 'breathing' | 'antisaccade'

  @IsNumber()
  index: number;

  @IsNumber()
  completedAt: number;

  @IsOptional()
  @IsObject()
  simon?: any;

  @IsOptional()
  @IsObject()
  antisaccade?: any;

  @IsOptional()
  @IsObject()
  reactionTime?: any;

  @IsOptional()
  @IsString()
  breathingSlug?: string;

  @IsOptional()
  @IsNumber()
  totalRounds?: number;
}

export class SubmitTrainingResultDto {
  @IsUUID()
  trainingId: string;

  @IsNumber()
  @Min(0)
  startedAt: number;

  @IsNumber()
  @Min(0)
  completedAt: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PracticeResultDto)
  practiceResults: PracticeResultDto[];
}

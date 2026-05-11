// dto/create-report.dto.ts
import { IsNumber, IsString,  IsNotEmpty, IsOptional, IsDate, Min, Max  } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReportDto {
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @ApiProperty({ description: 'Total score', example: 100 })
  total!: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ description: 'Term ID', example: 1 })
  term!: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(100)
  @ApiProperty({ description: 'Average score', example: 85 })
  average!: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ description: 'ID of the student this report belongs to', example: 1 })
  studentId!: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(100)
  @ApiProperty({ description: 'Grade (0-100)', example: 85 })
  grade!: number;

  @IsNumber()
  @IsNotEmpty()
  @Min(1)
  @ApiProperty({ description: 'Rank of the student in the class', example: 5 })
  rank!: number;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  @ApiProperty({ description: 'Date when the report was generated', example: '2024-06-01T12:00:00Z' })
  generatedAt?: Date;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ description: 'ID of the class this report belongs to', example: 1, required: false })
  classId?: number;
}
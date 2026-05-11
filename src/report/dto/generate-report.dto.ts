// dto/generate-report.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsNotEmpty } from 'class-validator';

export class GenerateBatchReportDto {
    @IsNumber()
    @IsNotEmpty()
    @ApiProperty({ description: 'ID of the class to generate the report for', example: 1 })
    class!: number;

    @IsNumber()
    @IsNotEmpty()
    @ApiProperty({ description: 'Term to generate the report for', example: 1 })
    term!: number;
}

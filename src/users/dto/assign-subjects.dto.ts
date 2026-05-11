import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber } from 'class-validator';

export class AssignSubjectsDto {
    @ApiProperty({ description: 'Array of subject IDs', example: ["English", "Maths"] })
    @IsArray()
    subjects: string[];
}

import { ApiProperty } from '@nestjs/swagger';
import { IsNumber } from 'class-validator';

export class AssignClassDto {
    @ApiProperty({ description: 'Class ID to assign', example: 1 })
    @IsNumber()
    classId: number;
}

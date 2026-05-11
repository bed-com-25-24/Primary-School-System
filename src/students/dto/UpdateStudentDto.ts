import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsOptional } from 'class-validator'; 
import { CreateStudentDto } from './CreateStudentDto';

export class UpdateStudentDto extends PartialType(CreateStudentDto) {
  @IsOptional()
  @ApiProperty({ description: 'Full name of the student', example: 'John Doe' })
  fullName?: string;

  @IsOptional()
  @ApiProperty({ description: 'Email address of the student', example: 'john.doe@school.com' })
  email?: string;

  @IsOptional()
  @ApiProperty({ description: 'Date of birth of the student', example: '2000-01-01' })
  dateOfBirth?: string;
}
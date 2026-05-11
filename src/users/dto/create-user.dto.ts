import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @ApiProperty({ description: 'First name of the user', example: 'John' })
    firstName: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({ description: 'Last name of the user', example: 'Doe' })
    LastName: string;

    @IsEmail()
    @ApiProperty({ description: 'Email address used as username', example: 'example@domain.com' })
    email: string;

    @IsString()
    @MinLength(8)
    @ApiProperty({ description: 'Password must be at least 8 characters long' })
    password: string;

    @IsOptional()
    @IsString()
    @ApiProperty({ description: 'Role of the user (e.g., headteacher, teacher, admin)', example: 'admin' })
    role?: string;

    @IsOptional()
    @ApiProperty({ description: 'Subjects assigned to the teacher', example: ["English", "Mathematics", "Science"] })
    subjects?: string[];

    @IsOptional()
    @IsNumber()
    @ApiProperty({ description: 'Class assigned to the user', example: 1 })
    classId?: number;
}

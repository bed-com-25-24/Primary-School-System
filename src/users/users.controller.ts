import {
    Controller,
    Get,
    Post,
    Body,
    Put,
    Param,
    Delete,
    ParseIntPipe,
    UseGuards,
    Query,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiParam } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { AssignSubjectsDto } from './dto/assign-subjects.dto';
import { AssignClassDto } from './dto/assign-class.dto';
import { JwtAuthGuard } from '../auth/jwt/jwt-auth.guard';
import { RolesGuard } from '../auth/roles/roles.guard';
import { Roles } from '../auth/roles/roles.decorator';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    // POST /api/v1/users — admin only
    @UseGuards(RolesGuard)
    @Roles('admin')
    @Post()
    @ApiOperation({ summary: 'Register a new user (admin only)' })
    create(@Body() createUserDto: CreateUserDto) {
        return this.usersService.create(createUserDto);
    }

    // GET /api/v1/users — list all teachers
    @Get()
    @ApiOperation({ summary: 'List all users' })
    findAll(@Query() query: any) {
        return this.usersService.findAll();
    }

    // GET /api/v1/users/:id
    @Get(':id')
    @ApiOperation({ summary: 'Get a specific user by ID' })
    @ApiParam({ name: 'id', description: 'User ID' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.findOne(id);
    }

    // PUT /api/v1/users/:id
    @Put(':id')
    @ApiOperation({ summary: 'Update a user' })
    @ApiParam({ name: 'id', description: 'User ID' })
    update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
        return this.usersService.updateUser(id, updateUserDto);
    }

    // DELETE /api/v1/users/:id — admin only
    @UseGuards(RolesGuard)
    @Roles('admin')
    @Delete(':id')
    @ApiOperation({ summary: 'Delete a user (admin only)' })
    @ApiParam({ name: 'id', description: 'User ID' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.remove(id);
    }

    // GET /api/v1/users/:id/subjects
    @Get(':id/subjects')
    @ApiOperation({ summary: 'Get assigned subjects for a user' })
    @ApiParam({ name: 'id', description: 'User ID' })
    getSubjects(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.getSubjects(id);
    }

    // GET /api/v1/users/:id/class
    @Get(':id/class')
    @ApiOperation({ summary: 'Get assigned class for a user' })
    @ApiParam({ name: 'id', description: 'User ID' })
    getClass(@Param('id', ParseIntPipe) id: number) {
        return this.usersService.getClass(id);
    }

    // POST /api/v1/users/:id/subjects — admin only
    @UseGuards(RolesGuard)
    @Roles('admin')
    @Post(':id/subjects')
    @ApiOperation({ summary: 'Assign subjects to a user' })
    assignSubjects(@Param('id', ParseIntPipe) id: number, @Body() assignSubjectsDto: AssignSubjectsDto) {
        return this.usersService.assignSubjects(id, assignSubjectsDto.subjects);
    }

    // PUT /api/v1/users/:id/class — admin only
    @UseGuards(RolesGuard)
    @Roles('admin')
    @Put(':id/class')
    @ApiOperation({ summary: 'Assign a class to a user' })
    assignClass(@Param('id', ParseIntPipe) id: number, @Body() assignClassDto: AssignClassDto) {
        return this.usersService.assignClass(id, assignClassDto.classId);
    }
}


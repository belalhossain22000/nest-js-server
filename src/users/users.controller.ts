import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-user.dto';
import { TrimPipe } from './pipes/trim.pipe';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // GET /users
  @Get()
  getUsers() {
    return this.usersService.findAll();
  }

  // GET /users/:id
  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.usersService.findOne(Number(id));
  }

  @Post()
  createUser(@Body(new TrimPipe()) body: CreateUserDto) {
    return this.usersService.create(body);
  }
}

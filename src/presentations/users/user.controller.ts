import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { CreateUserUseCase } from 'src/applications/use-cases/users/create-user.use-case';

@Controller('users')
export class UserController {
  constructor(private createUserUseCase: CreateUserUseCase) {}

  @Post('')
  createUser(@Body() dto: CreateUserDto) {
    return this.createUserUseCase.execute(dto);
  }

  @Get('')
  getUsers() {
    // ... Logic to get users would go here
    return [];
  }
}

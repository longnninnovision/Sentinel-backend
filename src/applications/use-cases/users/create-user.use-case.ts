import { Injectable } from '@nestjs/common';
import { CommandBase } from 'src/shared/base/command.base';
import { CreateUserDto } from 'src/presentations/users/dtos/create-user.dto';

@Injectable()
export class CreateUserUseCase implements CommandBase<CreateUserDto, string> {
  execute(dto: CreateUserDto): string {
    console.log('Executing CreateUserUseCase with DTO:', dto);
    return 'User created successfully';
  }
}

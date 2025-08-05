import { CreateUserDto } from 'src/presentations/users/dtos/create-user.dto';

export interface IUserRepository {
  createUser(dto: CreateUserDto): Promise<string>;
}

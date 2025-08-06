import { UserEntity } from 'src/domain/entities/user.entity';

export const USER_REPOSITORY = Symbol('IUserRepository');

export interface IUserRepository {
  /**
   * Finds a user by their email address.
   * @param email The email address to search for.
   * @returns The user entity or null if not found.
   */
  findByEmail(email: string): Promise<UserEntity | null>;

  /**
   * Finds a user by their ID.
   * @param id The ID of the user.
   * @returns The user entity or null if not found.
   */
  findById(id: number): Promise<UserEntity | null>;

  /**
   * Saves a user's information (for both creation and updates).
   * @param user The user entity to save.
   * @returns The saved user entity.
   */
  save(user: UserEntity): Promise<UserEntity>;
}

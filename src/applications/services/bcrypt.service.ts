export const BCRYPT_SERVICE = Symbol('IBcryptService');

export interface IBcryptService {
  /**
   * Hashes a plain-text string.
   * @param plainText The plain-text string to hash.
   * @returns A promise that resolves to the hashed string.
   */
  hash(plainText: string): Promise<string>;

  /**
   * Compares a plain-text string against a hash.
   * @param plainText The plain-text string to compare.
   * @param hash The hash to compare against.
   * @returns A promise that resolves to true if the text matches the hash, otherwise false.
   */
  compare(plainText: string, hash: string): Promise<boolean>;
}

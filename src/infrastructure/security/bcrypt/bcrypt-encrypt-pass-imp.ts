import { EncryptPassword } from "../encrypt-password";
import bcrypt from "bcrypt";

export class BcryptEncryptPassword implements EncryptPassword {
  private bcryptInstance = bcrypt;
  
  private constructor() { }

  public static create() {
    return new BcryptEncryptPassword()
  }
  
  async encrypt(password: string): Promise<string> {
    return await this.bcryptInstance.hash(password, 12);
  }
  
  async compare(password: string, userPassword: string): Promise<boolean> {
    return await this.bcryptInstance.compare(password, userPassword);
  }
  
}
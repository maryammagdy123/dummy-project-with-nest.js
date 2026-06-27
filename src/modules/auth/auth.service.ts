import { BadRequestException, Injectable } from '@nestjs/common';
import { CustomerRepository } from 'src/models/customer/customer.repository';
import { SignupDTO } from './dto/signup.dto';
// import { LoginDTO } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private readonly customerRepo: CustomerRepository) {}

  public signup = async (signupDTO: SignupDTO) => {
    //check user existence
    const userExist = await this.customerRepo.findOne({
      email: signupDTO.email,
    });
    if (userExist) {
      throw new BadRequestException('This email already in use');
    }
    //TODO:
    //hash password
    // const hashedPassword = signupDTO.password;
    //send email for verification
    //save otp into cache
    //save user data into cache
    //  remove otp from cache (sperated logic)
    //create user into db ,
    return this.customerRepo.create({ ...signupDTO });
  };

  // public login = async (loginDTO: LoginDTO) => {};
}

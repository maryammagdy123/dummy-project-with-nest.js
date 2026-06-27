import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDTO } from './dto/signup.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  async signup(@Body() signupDTO: SignupDTO) {
    const createdUser = await this.authService.signup(signupDTO);
    return {
      success: true,
      message: 'Signup successfully!',
      data: {
        createdUser,
      },
    };
  }
}

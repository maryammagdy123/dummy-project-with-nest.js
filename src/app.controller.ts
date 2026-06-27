import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { AppService } from './app.service';
import type { Request, Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Post('auth/login')
  //by default this returns  201 as a status code , to modify it use @HTTPCode()
  @HttpCode(200)
  login(@Body() body: { email: string; password: string }) {
    console.log(body);
    const x = true;
    if (x !== true) {
      throw new UnauthorizedException('Invalid Credentials');
    }
    return {
      token: '12345',
    };
  }
  @Get()
  getHello() {
    return {
      message: 'Hello world!',
    };
  }
}

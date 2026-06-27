import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { CommonMongoModule } from 'src/common/shared/modules/common-mongo.module';

@Module({
  imports: [CommonMongoModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}

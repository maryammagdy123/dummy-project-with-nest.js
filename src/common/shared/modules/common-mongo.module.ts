import { Module } from '@nestjs/common';
import { UserMongoModule } from './user-mongo.module';

@Module({
  imports: [UserMongoModule], //register models
  controllers: [],
  providers: [],
  exports: [UserMongoModule],
}) //metadata
export class CommonMongoModule {}

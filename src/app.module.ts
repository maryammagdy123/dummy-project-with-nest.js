import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './config/configuration';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { UserModule } from './modules/user/user.module';
import { CommonMongoModule } from './common/shared/modules/common-mongo.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('database.url'),
        onConnectionCreate: (connection: Connection) => {
          connection.on('connected', () => {
            console.log('Connected to database');
          });

          connection.on('error', (error) => {
            console.log('Database Error:', error);
          });

          connection.on('disconnected', () => {
            console.log('Database Disconnected');
            console.log(configService.get('database.url'));
          });

          return connection;
        },
      }),
    }),
    AuthModule,
    UserModule,
    CommonMongoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

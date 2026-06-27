import { Injectable } from '@nestjs/common';
import { AbstractRepository } from '../abstract.repository';
import { User, UserDocumment } from './user.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class UserRepository extends AbstractRepository<UserDocumment> {
  constructor(@InjectModel(User.name) userModel: Model<UserDocumment>) {
    super(userModel);
  }
}

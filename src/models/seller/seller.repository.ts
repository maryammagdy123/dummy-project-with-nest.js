import { Injectable } from '@nestjs/common';
import { AbstractRepository } from '../abstract.repository';

import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Seller, SellerDocument } from './seller.schema';

@Injectable()
export class SellerRepository extends AbstractRepository<SellerDocument> {
  constructor(@InjectModel(Seller.name) sellerModel: Model<SellerDocument>) {
    super(sellerModel);
  }
}

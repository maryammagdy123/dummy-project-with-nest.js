import { Injectable } from '@nestjs/common';
import { AbstractRepository } from '../abstract.repository';

import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Customer, CustomerDocument } from './customer.schema';

@Injectable()
export class CustomerRepository extends AbstractRepository<CustomerDocument> {
  constructor(
    @InjectModel(Customer.name) customerModel: Model<CustomerDocument>,
  ) {
    super(customerModel);
  }
}

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CustomerRepository } from 'src/models/customer/customer.repository';
import { Customer, CustomerSchema } from 'src/models/customer/customer.schema';
import { SellerRepository } from 'src/models/seller/seller.repository';
import { Seller, SellerSchema } from 'src/models/seller/seller.schema';
import { UserRepository } from 'src/models/user/user.repository';
import { User, UserSchema } from 'src/models/user/user.schema';
import { UserService } from 'src/modules/user/user.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: User.name,
        schema: UserSchema,
        discriminators: [
          { name: Seller.name, schema: SellerSchema },
          { name: Customer.name, schema: CustomerSchema },
        ],
      },
    ]),
  ], //register models
  controllers: [],
  providers: [
    UserRepository,
    UserService,
    CustomerRepository,
    SellerRepository,
  ],
  exports: [MongooseModule, CustomerRepository, SellerRepository],
}) //metadata
export class UserMongoModule {}

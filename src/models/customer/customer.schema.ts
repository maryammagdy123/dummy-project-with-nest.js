import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { GendurEnum, RoleEnum } from 'src/common/enums';
export type CustomerDocument = HydratedDocument<Customer>;
@Schema({ timestamps: true, discriminatorKey: 'role' })
export class Customer {
  _id!: Types.ObjectId;
  name!: string;
  email!: string;
  password!: string;
  profilePicture!: string;
  gender!: GendurEnum;
  role!: RoleEnum;
  @Prop({ type: Boolean })
  isActive!: boolean;
  @Prop({ type: String })
  socialLink!: string;
}
export const CustomerSchema = SchemaFactory.createForClass(Customer);

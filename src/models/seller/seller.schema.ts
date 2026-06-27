import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { GendurEnum, RoleEnum } from 'src/common/enums';
export type SellerDocument = HydratedDocument<Seller>;
@Schema({ timestamps: true, discriminatorKey: 'role' })
export class Seller {
  _id!: Types.ObjectId;
  name!: string;
  email!: string;
  password!: string;
  profilePicture!: string;
  gender!: GendurEnum;
  role!: RoleEnum;
  @Prop({ type: Boolean })
  isActive!: boolean;
}
export const SellerSchema = SchemaFactory.createForClass(Seller);

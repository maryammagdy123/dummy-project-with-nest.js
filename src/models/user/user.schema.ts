import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { GendurEnum } from 'src/common/enums';
export type UserDocumment = HydratedDocument<User>;
@Schema({ timestamps: true, discriminatorKey: 'role' })
export class User {
  _id!: Types.ObjectId;
  @Prop({ type: String, required: true, minlength: 2 })
  name!: string;
  @Prop({ type: String, required: true, unique: true, toLocaleLowerCase: true })
  email!: string;
  @Prop({ type: String, required: true, minlength: 8 })
  password!: string;
  @Prop({ required: false })
  profilePicture!: string;
  @Prop({ type: Number, enum: GendurEnum, default: GendurEnum.MALE })
  gender!: GendurEnum;
}
export const UserSchema = SchemaFactory.createForClass(User); //class

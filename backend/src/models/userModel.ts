import { Schema, model } from 'mongoose';
import bcrypt from 'bcryptjs'

interface IUser {
  username: string;
  fullName: string;
  email: string;
  password: string;
  bio: string;
  avatar: string;
  website: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },

    fullName: {
      type: String,
      required: [true, 'Full name is required'],
    },

    username: {
      type: String,
      required: [true, 'Username is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, 'Password is required'],
      select: false,
    },
    bio: {type: String, default: '', maxlength: 150},
    avatar: {type: String, default: ''},
    website: {type: String, default: '', trim: true},
  },
  {
    timestamps: true,
  },
);
userSchema.pre('save', async function() {
  if( !this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10)
})

const User = model<IUser>('User', userSchema);

export default User;

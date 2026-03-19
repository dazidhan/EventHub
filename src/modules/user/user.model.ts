import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcryptjs";
import { match } from "node:assert";

export interface IUser extends Document {
    name: string
    email: string
    password?: string
    role: `user` | `admin` | `organizer`
    createdAt: Date
    updatedAt: Date
}

const UserSchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, `Nama wajib diisi`],
            trim: true,
            maxlength: [50, `Nama tidak boleh lebih dari 50 karakter`]
        },

        email: {
            type: String,
            required: [true, `Email wajib diisi`],
            unique: true,
            lowercase: true,
            match: 
            [
                /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
                'Silakan masukkan email yang valid',
            ],
        },

        password: { 
            type: String,
            required: [true, `Password wajib diisi`],
            minlength: [6, `Password minimal 6 karakter`],
            select: false // Standar keamanan: jangan kembalikan password saat query find()
        },

        role: {
            type: String,
            enum: [`user`, `admin`, `organizer`],
            default: `user`
        }
    },
    {
        timestamps: true
    }
)

// Tambahkan (this: IUser) agar TypeScript tahu konteks "this" adalah User
UserSchema.pre('save', async function (this: IUser) {
  // 1. Cek apakah password dimodifikasi dan pastikan password itu ada (bukan undefined)
  if (!this.isModified('password') || !this.password) {
    return; // Tidak perlu return next(), cukup return biasa
  }

  // 2. Proses hashing tanpa perlu try-catch dan next()
  const salt = await bcrypt.genSalt(10);
  
  // Gunakan "as string" untuk meyakinkan TypeScript bahwa ini pasti string
  this.password = await bcrypt.hash(this.password as string, salt);
});

const User = mongoose.model<IUser>(`User`, UserSchema)
export default User

// import mongoose, { Schema } from "mongoose";
// import bcrypt from "bcryptjs";
// import { IUser, UserRole } from "../interfaces/user.interfaces";

// const UserSchema: Schema = new Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//     },
//     email: {
//       type: String,
//       required: true,
//       unique: true, // Email gak boleh kembar
//       lowercase: true,
//     },
//     password: {
//       type: String,
//       required: true,
//       select: false, // PENTING: Password gak bakal ikut kalau kita query user (Security)
//     },
//     role: {
//       type: String,
//       enum: Object.values(UserRole), // Validasi harus sesuai Enum
//       default: UserRole.ATTENDEE,
//     },
//   },
//   {
//     timestamps: true, // Otomatis bikin createdAt & updatedAt
//   }
// );

// // 🔥 PRE-SAVE HOOK (Middleware Mongoose)
// // Sebelum data disimpan (save), jalankan fungsi ini:
// UserSchema.pre<IUser>("save", async function (next) {
//   // Kalau password tidak diubah (misal cuma update nama), jangan hash ulang
//   if (!this.isModified("password")) {
//     return next();
//   }

//   // Hash password dengan salt 10 putaran
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });

// // 🔥 METHOD TAMBAHAN
// // Kita tempelkan fungsi cek password langsung di model user
// UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
//   return await bcrypt.compare(candidatePassword, this.password);
// };

// export default mongoose.model<IUser>("User", UserSchema);
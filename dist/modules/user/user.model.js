"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const UserSchema = new mongoose_1.Schema({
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
        match: [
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
}, {
    timestamps: true
});
// Tambahkan (this: IUser) agar TypeScript tahu konteks "this" adalah User
UserSchema.pre('save', async function () {
    // 1. Cek apakah password dimodifikasi dan pastikan password itu ada (bukan undefined)
    if (!this.isModified('password') || !this.password) {
        return; // Tidak perlu return next(), cukup return biasa
    }
    // 2. Proses hashing tanpa perlu try-catch dan next()
    const salt = await bcryptjs_1.default.genSalt(10);
    // Gunakan "as string" untuk meyakinkan TypeScript bahwa ini pasti string
    this.password = await bcryptjs_1.default.hash(this.password, salt);
});
const User = mongoose_1.default.model(`User`, UserSchema);
exports.default = User;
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

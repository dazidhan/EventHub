"use strict";
// import { Document } from "mongoose";
// // Kita bikin Role ini jadi Enum biar gak typo
// // User cuma bisa milih salah satu dari ini.
// export enum UserRole {
//   ORGANIZER = "organizer",
//   ATTENDEE = "attendee",
//   ADMIN = "admin" // Buat jaga-jaga kalau nanti butuh super admin
// }
// export interface IUser extends Document {
//   name: string;
//   email: string;
//   password: string;
//   role: UserRole; // Perhatikan ini tipe datanya Enum
//   createdAt: Date;
//   updatedAt: Date;
//   // Method untuk cek password nanti
//   comparePassword(candidatePassword: string): Promise<boolean>;
// }

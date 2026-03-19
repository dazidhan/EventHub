import mongoose, { Schema, Document } from "mongoose";

// 1. Interface TypeScript untuk Event
export interface IEvent extends Document {
    title: string;
    description: string;
    date: Date;
    location: string;
    price: number;
    capacity: number;
    // Ini cara TypeScript mendefinisikan tipe data ID dari MongoDB
    organizer: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

// 2. Definisi Schema Mongoose
const EventSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Judul event wajib diisi"],
      trim: true,
      maxlength: [100, "Judul tidak boleh lebih dari 100 karakter"],
    },
    description: {
      type: String,
      required: [true, "Deskripsi wajib diisi"],
    },
    date: {
      type: Date,
      required: [true, "Tanggal event wajib diisi"],
    },
    location: {
      type: String,
      required: [true, "Lokasi wajib diisi"],
    },
    price: {
      type: Number,
      required: [true, "Harga tiket wajib diisi"],
      min: [0, "Harga tidak boleh minus"],
      default: 0, // 0 berarti gratis
    },
    capacity: {
      type: Number,
      required: [true, "Kapasitas wajib diisi"],
      min: [1, "Kapasitas minimal 1 orang"],
    },
    // 3. RELASI KE MODEL USER
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // NAMA INI HARUS SAMA PERSIS DENGAN NAMA MODEL USER YANG KITA EXPORT SEBELUMNYA
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// 4. SENIOR TRICK: Indexing
// Kita memberi tahu MongoDB: "Tolong buatkan daftar isi (index) khusus untuk kolom organizer dan date"
// Ini akan membuat query `.find({ organizer: id })` berjalan secepat kilat (O(log n)) dibanding mencari satu per satu (O(n)).
EventSchema.index({ organizer: 1 });
EventSchema.index({ date: 1 });

// 5. Export Model
const Event = mongoose.model<IEvent>("Event", EventSchema);
export default Event;

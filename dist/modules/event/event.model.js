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
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
// 2. Definisi Schema Mongoose
const EventSchema = new mongoose_1.Schema({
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
        type: mongoose_1.default.Schema.Types.ObjectId,
        ref: "User", // NAMA INI HARUS SAMA PERSIS DENGAN NAMA MODEL USER YANG KITA EXPORT SEBELUMNYA
        required: true,
    },
}, {
    timestamps: true,
});
// 4. SENIOR TRICK: Indexing
// Kita memberi tahu MongoDB: "Tolong buatkan daftar isi (index) khusus untuk kolom organizer dan date"
// Ini akan membuat query `.find({ organizer: id })` berjalan secepat kilat (O(log n)) dibanding mencari satu per satu (O(n)).
EventSchema.index({ organizer: 1 });
EventSchema.index({ date: 1 });
// 5. Export Model
const Event = mongoose_1.default.model("Event", EventSchema);
exports.default = Event;

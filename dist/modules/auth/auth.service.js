"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.loginUser = exports.registerUser = void 0;
const user_model_1 = __importDefault(require("../user/user.model"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errors_1 = require("../../utils/errors");
const registerUser = async (userData) => {
    const { name, email, password, role } = userData;
    const userExist = await user_model_1.default.findOne({ email });
    if (userExist) {
        throw new errors_1.ApiError(400, "Email sudah terdaftar, Gunakan email lain");
    }
    const user = await user_model_1.default.create({
        name,
        email,
        password,
        role: role || `user`
    });
    return user;
};
exports.registerUser = registerUser;
const loginUser = async (credentials) => {
    const { email, password } = credentials;
    // 💡 SENIOR TRICK: Karena di Model kita set `select: false` untuk password,
    // kita harus eksplisit memanggil `.select('+password')` agar password ikut terbaca untuk dicocokkan.
    const user = await user_model_1.default.findOne({ email }).select('+password');
    if (!user || (await bcryptjs_1.default.compare(password, user.password))) {
        throw new errors_1.ApiError(401, "Kredensial tidak valid (Email dan Password salah");
    }
    // 4. Generate Token JWT jika password cocok
    const payload = { id: user._id, role: user.role };
    const secret = process.env.JWT_SECRET;
    const expiresIn = process.env.JWT_EXPIRES_IN || '1d';
    const token = jsonwebtoken_1.default.sign(payload, secret, { expiresIn });
    return { user, token };
};
exports.loginUser = loginUser;
const getMe = async (userId) => {
    const user = await user_model_1.default.findById(userId);
    if (!user) {
        throw new errors_1.ApiError(404, 'User tidak ditemukan.');
    }
    return user;
};
exports.getMe = getMe;

import User from "../user/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ApiError } from "../../utils/errors";

export const registerUser = async (userData: any) => {
    const { name, email, password, role } = userData

    const userExist = await User.findOne({ email })

    if (userExist) {
        throw new ApiError(400, "Email sudah terdaftar, Gunakan email lain");
    }

    const user = await User.create({
        name,
        email,
        password,
        role: role || `user`
    })
    return user
}

export const loginUser = async (credentials: any) => {
    const { email, password } = credentials
    
    // 💡 SENIOR TRICK: Karena di Model kita set `select: false` untuk password,
    // kita harus eksplisit memanggil `.select('+password')` agar password ikut terbaca untuk dicocokkan.
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || (await bcrypt.compare(password, user.password as string))) {
        throw new ApiError(401, "Kredensial tidak valid (Email dan Password salah");   
    }

    // 4. Generate Token JWT jika password cocok
    const payload = { id: user._id, role: user.role };
    const secret = process.env.JWT_SECRET as string;
    const expiresIn = (process.env.JWT_EXPIRES_IN as jwt.SignOptions[`expiresIn`]) || '1d';

    const token = jwt.sign(payload, secret, { expiresIn });

    return { user, token }
}

export const getMe = async (userId: string) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User tidak ditemukan.');
  }
  return user;
};
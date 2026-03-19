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
exports.getMe = exports.loginUser = exports.registerUser = void 0;
const async_handler_1 = require("../../utils/async-handler");
const errors_1 = require("../../utils/errors");
const authService = __importStar(require("./auth.service"));
exports.registerUser = (0, async_handler_1.asyncHandler)(async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        throw new errors_1.ApiError(400, `Nama, email, dan password wajib diisi`);
    }
    const user = await authService.registerUser(req.body);
    res.status(201).json({
        success: true,
        message: `Registrasi berhasil`,
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role
        }
    });
});
exports.loginUser = (0, async_handler_1.asyncHandler)(async (req, res) => {
    const { email, password } = req.body;
    // 1. Validasi input
    if (!email || !password) {
        throw new errors_1.ApiError(400, "Email dan password wajib diisi");
    }
    const { user, token } = await authService.loginUser({ email, password });
    res.status(200).json({
        success: true,
        message: 'Login berhasil!',
        token,
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
});
exports.getMe = (0, async_handler_1.asyncHandler)(async (req, res) => {
    const userId = req.user?.id;
    if (!userId) {
        throw new errors_1.ApiError(404, "User tidak ditemukan");
    }
    const user = await authService.getMe(userId);
    res.status(200).json({
        success: true,
        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
        },
    });
});

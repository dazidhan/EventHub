import mongoose, { Schema, Document } from "mongoose";

export interface IPayment extends Document {
    ticket: mongoose.Types.ObjectId
    user: mongoose.Types.ObjectId
    amount: number
    paymentMethod: `tranfer_bank` | `credit_card` | `ewallet`
    status: `success` | `failed`
    createdAt: Date
    updatedAt: Date
}

const PaymentSchema: Schema = new Schema(
    {
        ticket: {
            type: mongoose.Schema.Types.ObjectId,
            ref: `Ticket`,
            required: true
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: `User`,
            required: true
        },
        amount: {
            type: Number,
            required: true
        },
        paymentMethod: {
            type: String,
            enum: [`tranfer_bank`, `credit_card`, `ewallet`],
            required: [true, `Metode pembayaran wajib diisi`]
        },
        status: {
            type: String,
            enum: [`success`, `failed`],
            default: `success`
        }
    }, {
        timestamps: true
    }
)

const Payment = mongoose.model<IPayment>(`Payment`, PaymentSchema)
export default Payment


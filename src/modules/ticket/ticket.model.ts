import mongoose, { Schema, Document } from 'mongoose';

export interface ITicket extends Document {
  event: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const TicketSchema: Schema = new Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'Minimal pembelian 1 tiket'],
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled'],
      default: 'pending', // Default pending karena belum dibayar
    },
  },
  {
    timestamps: true,
  }
);

// Indexing untuk mempercepat pencarian tiket milik seorang user
TicketSchema.index({ user: 1 });
TicketSchema.index({ event: 1 });

const Ticket = mongoose.model<ITicket>('Ticket', TicketSchema);
export default Ticket;
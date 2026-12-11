import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    condition: { type: String, enum: ['Like New', 'Good', 'Fair'], default: 'Good' },
    image: { type: String, trim: true },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    status: { type: String, enum: ['active', 'sold'], default: 'active' },
  },
  { timestamps: true },
)

productSchema.index({ seller: 1 })
productSchema.index({ category: 1, status: 1 })

export const Product = mongoose.model('Product', productSchema)

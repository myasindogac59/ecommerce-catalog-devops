const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Ürün adı zorunlu'],
    trim: true                    
  },
  description: {
    type: String,
    required: [true, 'Açıklama zorunlu']
  },
  price: {
    type: Number,
    required: [true, 'Fiyat zorunlu'],
    min: [0, 'Fiyat 0\'dan küçük olamaz']
  },
  category: {
    type: String,
    required: [true, 'Kategori zorunlu'],
    enum: ['elektronik', 'giyim', 'kitap', 'spor', 'ev'] 
  },
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  imageUrl: {
    type: String,
    default: 'https://via.placeholder.com/300'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true 
});

module.exports = mongoose.model('Product', productSchema);
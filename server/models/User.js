import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    index: true  // Single-field index
  },
  password: {
    type: String,
    required: true
  },
  avatar: String
}, {
  timestamps: true
});

// Alternative syntax:
// userSchema.index({ email: 1 });

export default mongoose.model('User', userSchema);
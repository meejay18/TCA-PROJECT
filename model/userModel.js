const mongoose = require('mongoose')

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
    },

    resetPasswordExpiriedAt: {
      type: String,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      required: true,
      default: 'user',
      enum: ['user', 'admin'],
    },
    otp: {
      type: String,
    },
    otpExpiredAt: {
      type: Number,
    },
  },
  { timestamps: true }
)

const userModel = mongoose.model('users', userSchema)
module.exports = userModel

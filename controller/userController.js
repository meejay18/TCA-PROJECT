const userModel = require('../model/userModel')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const emailSender = require('../middleware/nodemailer')
const signUpTemplate = require('../utils/emailTemplate')
const { resendOtpTemplate, forgotPasswordTemplate } = require('../utils/emailTemplate')

exports.signUp = async (req, res, next) => {
  const { firstName, lastName, phoneNumber, role, email, password } = req.body

  try {
    const user = await userModel.findOne({ email: email.toLowerCase() })
    if (user) {
      return res.status(404).json({
        message: 'User already exists, Log in to your account',
      })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    const otp = Math.round(Math.random() * 1e4)
      .toString()
      .padStart(4, '0')

    const newUser = new userModel({
      firstName,
      lastName,
      phoneNumber,
      password: hashedPassword,
      role,
      email,
      otp: otp,
      otpExpiredAt: Date.now() + 1000 * 60,
    })
    const savedUser = await newUser.save()

    const token = jwt.sign({ id: newUser.id, email: newUser.email }, process.env.JWT_SECRET, {
      expiresIn: '20mins',
    })

    // const link = `${req.protocol}://${req.get('host')}/users/verify/${token}`

    const emailOptions = {
      email: newUser.email,
      subject: 'Sign up successful',
      html: signUpTemplate(otp, newUser.firstName),
    }

    emailSender(emailOptions)

    return res.status(201).json({
      message: 'User created successfully',
      data: savedUser,
    })
  } catch (error) {
    next(error)
  }
}

exports.verify = async (req, res, next) => {
  // const { token } = req.params
  const { email, otp } = req.body

  try {
    // if (!token) {
    //   return res.status(404).json({
    //     message: 'token not found',
    //   })
    // }

    // const decoded = jwt.verify(token, process.env.JWT_SECRET)
    // const user = await userModel.findById(decoded.id)
    // if (!user) {
    //   return res.status(404).json({
    //     message: 'User not found',
    //   })
    // }

    const user = await userModel.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    if (Date.now() > user.otpExpiredAt) {
      return res.status(404).json({
        message: 'Otp expired',
      })
    }

    if (otp !== user.otp) {
      return res.status(404).json({
        message: 'Incorrect Otp',
      })
    }

    if (user.isVerified) {
      return res.status(400).json({
        message: 'User already verified, please proceed to login',
      })
    }

    Object.assign(user, {
      isVerified: true,
      otp: null,
      otpExpiredAt: null,
    })
    await user.save()
    res.status(404).json({
      message: 'User verified Successfully',
      data: user,
    })
  } catch (error) {
    // if (error instanceof jwt.JsonWebTokenError) {
    //   return res.status(500).json({
    //     message: 'Session expired, please resend verification',
    //   })
    // }
    next(error)
  }
}

exports.resendOtp = async (req, res, next) => {
  const { email } = req.body

  try {
    const user = await userModel.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    const newOtp = Math.floor(1000 + Math.random() * 9000).toString()
    user.otp = newOtp
    user.otpExpiredAt = Date.now() + 2 * 60 * 1000

    await user.save()

    const emailOptions = {
      email: user.email,
      subject: 'OTP Resent',
      html: resendOtpTemplate(newOtp, user.firstName),
    }

    await emailSender(emailOptions)

    res.status(200).json({
      message: 'OTP resent successfully',
    })
  } catch (error) {
    next(error)
  }
}

exports.loginUser = async (req, res, next) => {
  const { email, password } = req.body
  if (!email) {
    return res.status(400).json({
      message: 'Email required',
    })
  }
  if (!password) {
    return res.status(400).json({
      message: 'password required',
    })
  }
  try {
    const user = await userModel.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    const checkPassword = await bcrypt.compare(password, user.password)
    if (!checkPassword) {
      return res.status(400).json({
        message: 'Incorrect password',
      })
    }

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: '1hr',
    })

    res.status(500).json({
      message: 'Login successfull',
      token: token,
    })

    // a mail could be sent showing that the user has logged in at the current time
  } catch (error) {
    next(error)
  }
}

exports.changePassword = async (req, res, next) => {
  const { id } = req.user
  const { oldPassword, newPassword, confirmPassword } = req.body

  try {
    const user = await userModel.findById(id)
    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    const checkOldPassword = await bcrypt.compare(oldPassword, user.password)
    if (!checkOldPassword) {
      return res.status(400).json({
        message: 'Oldpassword Incorrect',
      })
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        message: 'newPassword mismatch',
      })
    }

    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(newPassword, salt)

    user.password = hashedPassword
    await user.save()

    return res.status(200).json({
      message: 'Password changed successfully',
    })
  } catch (error) {
    next(error)
  }
}

exports.forgotPassword = async (req, res, next) => {
  const { email } = req.body
  try {
    const user = await userModel.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '20m' })

    const link = `${req.protocol}://${req.get('host')}/users/reset/password/${token}`

    const emailOptions = {
      email: user.email,
      subject: 'Reset password',
      html: forgotPasswordTemplate(link, user.firstName),
    }

    emailSender(emailOptions)

    return res.status(200).json({
      message: 'forgot password request sent',
    })
  } catch (error) {
    next(error)
  }
}

exports.resetPassword = async (req, res, next) => {
  const { token } = req.params
  const { newPassword, confirmPassword } = req.body

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await userModel.findById(decoded.id)
    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
        message: 'Password mismatch',
      })
    }
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(newPassword, salt)

    const tokenExpiry = Date.now() + 5 * 60 * 1000

    if (Date.now() > tokenExpiry) {
      return res.status(400).json({
        message: 'Password expired, resend a password',
      })
    }

    user.password = hashedPassword
    user.resetPasswordExpiriedAt = tokenExpiry

    await user.save()

    return res.status(404).json({
      message: 'Password reset successfully',
    })
  } catch (error) {
    next(error)
  }
}

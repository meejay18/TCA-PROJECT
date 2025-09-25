const userModel = require('../model/userModel')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const emailSender = require('../middleware/nodemailer')
const signUpTemplate = require('../utils/emailTemplate')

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

    const newUser = new userModel({ firstName, lastName, phoneNumber, password: hashedPassword, role, email })
    const savedUser = await newUser.save()

    const token = jwt.sign({ id: newUser.id, email: newUser.email }, process.env.JWT_SECRET, {
      expiresIn: '20mins',
    })

    const link = `${req.protocol}://${req.get('host')}/users/verify/${token}`

    const emailOptions = {
      email: newUser.email,
      subject: 'Sign up successful',
      html: signUpTemplate(link, newUser.firstName),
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
  const { token } = req.params

  try {
    if (!token) {
      return res.status(404).json({
        message: 'token not found',
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await userModel.findById(decoded.id)
    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      })
    }

    if (user.isVerified) {
      return res.status(400).json({
        message: 'User already verified, please proceed to login',
      })
    }

    user.isVerified = true
    await user.save()
    return res.status(404).json({
      message: 'User verified Successfully',
      data: user,
    })
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return res.status(500).json({
        message: 'Session expired, please resend verification',
      })
    }
    next(error)
  }
}

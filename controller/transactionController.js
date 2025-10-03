const axios = require('axios')
const transactionModel = require('../model/transactionModel')
const userModel = require('../model/userModel')
const API_KEY = process.env.KORAPAY_SECRET_KEY

exports.initializePayment = async (req, res, next) => {
  const { name, amount, email, restaurantId, customerId } = req.body
  try {
    const ref = `MIJ-${Date.now()}${Math.floor(Math.random() * 1000)}`

    const data = {
      amount: amount,
      currency: 'NGN',

      customer: {
        name,
        email,
      },
      reference: ref,
    }

    const response = await axios.post('https://api.korapay.com/merchant/api/v1/charges/initialize', data, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${API_KEY}`,
      },
    })

    const transaction = new transactionModel({
      name,
      amount,
      email,
      reference: ref,
      restaurantId,
      customerId,
    })

    await transaction.save()

    return res.status(201).json({
      message: 'Transaction Successful',
      data: {
        reference: response?.data?.data?.reference,
        url: response?.data?.data?.checkout_url,
      },
    })
  } catch (error) {
    next(error)
  }
}

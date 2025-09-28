const restaurentsModel = require('../model/restaurentsModel')
const cloudinary =  require('../config/cloudinary')

exports.createRestaurents = async (req,res,next)=>{
  try {
    const {Name,Opening,Closing,logo,description} = req.body;
    const RestaurentsExists = await restaurentsModel.findOne({Name:Name.toLowerCase()})
    if (RestaurentsExists) {
      return res.status(400).json({
        message:'Restaurents Already exists'
      })
    }
    const Restaurents = new restaurentsModel({
      Name:Name.toLowerCase(),
      Opening,
      Closing,
      logo,
      description
    })
    await Restaurents.save()

    res.status(201).json({
      message:'Restaurents successfully created',
      data:Restaurents
    })
  } catch (error) {
    next(error)
  }
}
exports.getAll = async (req,res,next) =>{

  try {
    const Restaurents = await restaurentsModel.find()

    res.status(200).json({
      message:' Get All Restaurents in the database Successfully',
      data:Restaurents
    })
  } catch (error) {
    next(error)
  }
}
exports.getOne = async (req,res,next) =>{

  try {
    const {id} = req.params;
    const Restaurents = await restaurentsModel.findById(id);
    if (!Restaurents) {
      res.status(404).json({
        message:'Restaurents not found'
      })
    }
    res.status(200).json({
      message:'Restaurents found'
    })
  } catch (error) {
    next(error)
  }
}
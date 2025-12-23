const User = require('../models/usermodel.js')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')


const register = async(req,res)=>{
  const {Name , username , email,  password}= req.body
  try{ const newuser = new User({
    Name ,
   username, email, password
  })
  await newuser.save()
   res.status(200).json(newuser)
  } catch(error){
    res.status(401).json(`inavild cred ${error}`)
  }
}
const getuser = async(req, res)=>{
  const users = await User.find({})
  res.status(200).json(users)

}
const loginuser = async(req,res)=>{
  const {username, email, password} = req.body
  const finduser =[]
  let token =''
  try{
  if(username){
    finduser.push({username:username})
  }
  if(email){
    finduser.push({email:email})
  }
  const loginuser = await User.findOne({$or:finduser})
  const payload = {id:loginuser._id, username:loginuser.username }
  const ismatch = await bcrypt.compare(password, loginuser.password)
  if(ismatch){                                                                            
   token = jwt.sign(payload, process.env.JWT_SECRET) 
} 

res.status(200).json({
    message:'user login sucessfully',
    user :payload,
    token:token
})
  }
  catch(error){
    res.status(401).json({message:'invalid credential,', error:error})
  }

}
const changepassword = async(req, res)=>{
  const user = req.user
  const id = user._id
  const {password} = req.body
  try{
  const salt = await bcrypt.genSalt(10)
  const encrypt = await bcrypt.hash(password, salt)
  const change = await User.findByIdAndUpdate(id, {$set:{password:encrypt}} , {new:true})
  res.status(201).json({user:change})
  }
  catch(error){
    res.status(501).json({message:'something is wrong', error:error})
  }
}
module.exports={register, getuser, loginuser, changepassword}

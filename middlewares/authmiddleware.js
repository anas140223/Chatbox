 const jwt = require('jsonwebtoken') 
const User = require('../models/usermodel.js')
   const protected = async(req,res,next)=>{
     let token
   const authtoken = req.headers.authorization
   
   if(!authtoken || !authtoken.toLowerCase().startsWith('bearer')){
    res.json(501).json({message:'no bearer token is attach to the token'})
   }
   try {
   token = authtoken.split(' ')[1]
   const decode = jwt.verify(token , process.env.JWT_SECRET)
  const user = await User.findById(decode.id).select('-password'); 
  req.user = user
  
   next()
    } catch (error) {                                                          console.log(error)
  res.status(401).json({message:'token is expired'})
  }
  
  if(!token){
  res.status(501).json({                                                

    message:'there is no token attached to the header'})
  }
  }  
module.exports = protected

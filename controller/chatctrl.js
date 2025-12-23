const Chat = require('../models/chatmodel.js')
const User = require('../models/usermodel.js')

const accesschat = async(req,res)=>{
  const userid = req.query
  console.log(userid.userid)
  console.log(req.user._id)
 // if(!userid){
  //  res.status(400).json({message:'user is not in contact list'})
 // }
 var ischat = await Chat.find({
   groupchat:false,
    $and:[
     {users:{$all:[req.user.id, userid.userid]}},
      
    ]
  }).populate('users', '-password').populate('latestmessage')
  if(ischat.length >0){
    res.json(ischat[0])
 }else{
   var chatdata ={
     chatName:'sender',
    groupchat:false, 
     users:[req.user._id, userid.userid]
    }
   try {
     const newchat = await Chat.create(chatdata)
     const fetchchat = await Chat.findOne({_id:newchat._id}).populate('users', '-password')
     res.json({data:fetchchat})
    } catch (error) {
      res.status(501).json({message:error})
      
    }
  }
  
}
const fetchedchat = async (req, res) => {
  try {
    const { chatid } = req.query; 
    
    
    const fetch = await Chat.findOne({ _id: chatid }); 
    
    console.log(fetch);
    res.status(200).json(fetch);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
const groupchat = async(req,res)=>{
  const {users, chatName} = req.body
  var userlist = typeof users === 'String' ? JSON.parse(users) : users
  userlist.push(req.user_id)
  try {
    const groupchat = await Chat.create({
      chatName:chatName,
      groupchat:true,
      users:userlist, 
      groupAdmin:req.user._id
    })
    const fetchgroup = await Chat.findOne({_id:groupchat._id}).populate('users', '-password')
res.status(200).json({data:fetchgroup})   
  } catch (error) {
    res.status(500).json({message:error.message})
  }
  

  }
const updategroup = async(req,res)=>{
  const {gpid, users, chatName, action} = req.body
  try{
  const gp = await Chat.findById(gpid)
         if (gp.groupAdmin.toString() !== req.user._id.toString()) {
         return res.status(403).json({ message: "Only admins can update groups" });
         }
    let updatequery ={}
if(chatName){
  updatequery.chatName = chatName
}
if(users && action == 'add'){
  updatequery.$addToSet ={users: users}
}
else if(users && action == 'remove'){
  updatequery.$pull= {users:users}
}
const updatedgrp = await Chat.findByIdAndUpdate(gpid, updatequery,{new:true}).populate('users', '-password').populate('groupAdmin', '-password')
 res.status(200).json(updatedgrp)   
  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}




module.exports={accesschat, fetchedchat, groupchat, updategroup}

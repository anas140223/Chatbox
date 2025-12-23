const Chat = require('../models/chatmodel.js')                  
const User = require('../models/usermodel.js')
const Message = require('../models/messagemodel.js')

const sendmessage = async(req,res)=>{
  const { chatid, content} = req.body
  if(!chatid && !content){
    res.json({message:'you cant send the message'})
  }
  var newMessage = {
    sender:req.user._id,
    content:content,
    chats:chatid
  }
  let message = await Message.create(newMessage)
  message = await message.populate('sender', 'name')
  message = await message.populate('chats')
  message = await User.populate(message, {
            path: "chat.users",
            select: "name pic email",
        });


   await Chat.findByIdAndUpdate({_id:chatid}, {latestmessage:message._id})
  res.status(200).json({message:message})
 
}
module.exports ={sendmessage}

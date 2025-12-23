const mongoose = require('mongoose')


const chatschema = mongoose.Schema({
  chatName:{types:String},
  groupchat:{type:Boolean, default:false},

  users:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User'
  }],
  latestmessage:{type:mongoose.Schema.Types.ObjectId,
  ref:'Message'},
  groupAdmin:{type:mongoose.Schema.Types.ObjectId, ref:'User'}
},
  {
  timestamp:true
}
)
module.exports = mongoose.model('Chat', chatschema)

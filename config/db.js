const mongoose = require('mongoose')
const dbconnet = async ()=>{
  try {
   const conn = await mongoose.connect(process.env.MONGODB_URL) 
    console.log('database is connected')
  } catch (error) {
    console.log(error)
  }
}
module.exports = dbconnet

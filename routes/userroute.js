const express = require('express')
const router = express.Router()
const {register, getuser, loginuser, changepassword} =require('../controller/userctrl.js')
const protected = require('../middlewares/authmiddleware.js')


router.post('/register', register)
router.get('/all', getuser)
router.post('/login', loginuser)
router.put('/password', protected, changepassword )


module.exports= router

const express = require('express')
const router = express.Router()
const protected = require('../middlewares/authmiddleware.js')
const {sendmessage} = require('../controller/messagectrl.js')


router.post('/new', protected, sendmessage )
 

module.exports =router

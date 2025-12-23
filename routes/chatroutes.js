const express = require('express')
const router = express.Router()
const protected = require('../middlewares/authmiddleware.js')
const {accesschat, fetchedchat, groupchat, updategroup} = require('../controller/chatctrl.js')

router.get('/chat', protected, accesschat )
router.post('/msg', protected, fetchedchat )
router.post('/group', protected, groupchat)
router.put('/upgrp', protected,  updategroup)

module.exports = router

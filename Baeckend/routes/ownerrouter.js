const express = require('express')
const routes =express.Router();
const ownermodel = require('../models/owner.model')

routes.get('/owner',(req,res)=>{
    let product = req.flash('product')
    res.render('ownerAdmine',{product})
})


module.exports=routes
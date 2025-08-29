const mongoose = require('mongoose')
const userscema= new mongoose.Schema({
 
       Fullname:{
            type:String,
            required:true,
            minlength:[3,"first name must be at least 3 characterers"]

         },
        email:{
            type:String,
            required:true,
            unique:true,
            minlength:[5,"Email must be at least 5  characterers long"]
        },
        password:{
            type:String,
            required:true,  
            select:false,
        },
       cart:[
        {
      type: mongoose.Schema.Types.ObjectId,
      ref:"productsmodel",
           
       }
    ],
       isdmin:{
                type:Boolean,
       },
       orders:{
         type:Array,
         default:[],
       },
       contact:{
           type:Number,
       },
       Picture:{
          type:String,
       }
})
const usermodel=mongoose.model('usermodel',userscema)
module.exports=usermodel
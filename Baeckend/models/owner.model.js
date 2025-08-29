const mongoose = require('mongoose')
const ownerscema= new mongoose.Schema({
 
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
        products:{
          type:Array,
          default:[],
        },
       Picture:{
          type:String,
       },
       gstin:{
          type:String,
       }
})
const ownermodel=mongoose.model('ownermodel',ownerscema)
module.exports=ownermodel
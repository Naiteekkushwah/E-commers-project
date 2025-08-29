const mongoose = require('mongoose')
async function connection(){
    await mongoose.connect(process.env.DB_CONNET).then(()=>{
        console.log("connect to detabase");
     
    })
}

module.exports=connection
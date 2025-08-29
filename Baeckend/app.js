require('dotenv').config();
const express= require('express')
const dbconnect=require("./db/db")
dbconnect();
const cors = require('cors')
const app = express()
app.use(cors());
const userrouter = require('./routes/user.routes')
const ownerrouter = require('./routes/ownerrouter')
const productsrouter = require('./routes/productrouter')
const Sopes = require('./routes/Sops')
const cookieParser = require('cookie-parser');
const expressSession = require('express-session');
const flash = require('connect-flash');
app.use(
  expressSession({
  secret:process.env.EXPRESS_SECTION_KEY,
  resave:true,
  saveUninitialized: true
})
);
app.use(flash())
app.use(cookieParser())
app.set("view engine",'ejs')
app.use(express.static('public'))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/',Sopes)
app.use("/owner",ownerrouter)
app.use("/products",productsrouter)
app.use("/E-",userrouter)


module.exports=app
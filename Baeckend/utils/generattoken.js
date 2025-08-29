const Jwt = require('jsonwebtoken')

const genarattoken = (user)=>{
   return Jwt.sign(
  { email: user.email, password: user.password },
  process.env.JWT_SECRET,
  { expiresIn: '1h' }
);
}
module.exports.genarattoken=genarattoken
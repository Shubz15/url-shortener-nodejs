const jwt=require("jsonwebtoken");
const secret="Shubham@15";

//stateful auth
//const sessionIdToUserMap = new Map();

 //assigns the tokens to users
function setUser(user) {
  return jwt.sign({
    _id:user._id,
    email:user.email,
    role:user.role,
  },secret
);
}

 //for stateful auth
// function getUser(id) {
//  
//   //return sessionIdToUserMap.get(id);

// }

//for Stateless auth
function getUser(token){
  if(!token) return null;
  try{
    return jwt.verify(token,secret);
  }
  catch(error){
    return null;
  }
  
}

module.exports = {
  setUser,
  getUser,
};
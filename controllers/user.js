const jwt=require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const User = require("../models/user");
const { setUser } = require("../service/auth");

async function handleUserSignup(req, res) {
  const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.render("signup", {
        error: "Email already exists",
    });
}
  await User.create({
    name,
    email,
    password,
  });
  return res.redirect("/");
}

async function handleUserLogin(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email, password });

  if (!user)
    return res.render("login", {
      error: "Invalid Username or Password",
    });
  
    //session id used in stateful auth
  //const sessionId = uuidv4();

  //sessionId required in stateful
  //setUser(sessionId, user);

  //stateless auth
  const token= setUser(user);

  //stateful
  //res.cookie("uid", sessionId);

  //stateless
  //res.cookie("uid",token);
  //return res.redirect("/");

  //Using Header Bearer
   res.cookie("token",token);
   return res.redirect("/");

}

module.exports = {
  handleUserSignup,
  handleUserLogin,
};
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const sendWelcomeMail = require("../utils/sendMail");

const SALT_ROUNDS = 12;

// creates a token that has the id of the user, and it expires after 1 day
const createToken = (user) => {
  const userPayload = { id: user._id.toString(), username: user.username };
  return jwt.sign(userPayload, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// the data that we send to the frontend (without the password!)
const userData = (user) => {
  return {
    _id: user._id,
    name: user.name,
    username: user.username,
    email: user.email,
    bio: user.bio,
    image: user.image,
  };
};

// POST /api/auth/register
const register = async (req, res, next) => {
  try {
    const { name, password } = req.body;
    // the database saves them in lowercase, so I check with lowercase too
    const username = req.body.username.toLowerCase();
    const email = req.body.email.toLowerCase();

    // check if the email or the username is already used
    const oldUser = await User.findOne({
      $or: [{ email: email }, { username: username }],
    });
    if (oldUser) {
      return res
        .status(400)
        .jsend.fail({ message: "Email or username is already used" });
    }

    // never save the real password in the database
    const hash = await bcrypt.hash(password, SALT_ROUNDS);

    const user = new User({ name, username, email, password: hash });
    await user.save();

    sendWelcomeMail(user);

    res
      .status(201)
      .jsend.success({ token: createToken(user), user: userData(user) });
  } catch (err) {
    next(err); // go to the error handling middleware
  }
};

// POST /api/auth/login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email.toLowerCase() });
    // same message for wrong email and wrong password,
    // so nobody can know which emails are registered
    if (!user) {
      return res.status(401).jsend.fail({ message: "Wrong email or password" });
    }

    // compare the password with the hash
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.status(401).jsend.fail({ message: "Wrong email or password" });
    }

    res.jsend.success({ token: createToken(user), user: userData(user) });
  } catch (err) {
    next(err);
  }
};

module.exports = { register, login };

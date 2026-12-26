// All the Joi schemas of the project in one file
const Joi = require("joi");

const registerSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(50).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const profileSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  bio: Joi.string().max(200).allow(""),
});

const postSchema = Joi.object({
  text: Joi.string().max(1000).required(),
  tags: Joi.string().max(100).allow(""), // comes as one string: "react node"
});

// used for comments and messages because both have only text
const textSchema = Joi.object({
  text: Joi.string().max(500).required(),
});

// for the query of the feed: /api/posts?page=1&limit=5&tag=react
const filterSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(5),
  tag: Joi.string().optional(),
  userId: Joi.string().optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  profileSchema,
  postSchema,
  textSchema,
  filterSchema,
};

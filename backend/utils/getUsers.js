const User = require("../models/User");

// Posts, comments and notifications save only the id of the user.
// But the frontend needs the name and the picture too.
// This function takes an array of ids and returns the data of these users.
const getUsers = async (ids) => {
  // $in = find every user that his _id is inside the array
  // the second parameter is the projection (the fields that I want only)
  const users = await User.find(
    { _id: { $in: ids } },
    { name: 1, username: 1, image: 1 }
  );
  return users;
};

// finds one user inside the array by his id
const findUser = (users, id) => {
  // _id is an ObjectId so I convert it to string before comparing
  return users.find((user) => user._id.toString() === id);
};

module.exports = { getUsers, findUser };

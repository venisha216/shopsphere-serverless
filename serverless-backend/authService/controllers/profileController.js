const {
  getUserProfile,
  updateUser
} = require("../services/userService");

const getProfile = async (email) => {

  const user =
    await getUserProfile(email);

  if (!user) {
    return {
      statusCode: 404,
      body: JSON.stringify({
        message: "User not found"
      })
    };
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      username: user.username,
      email: user.email,
      address: user.address || {}
    })
  };
};

const updateProfile = async (
  email,
  body
) => {

  const user =
    await getUserProfile(email);

  if (!user) {
    return {
      statusCode: 404,
      body: JSON.stringify({
        message: "User not found"
      })
    };
  }

  const updatedUser = {
    ...user,
    address: body.address
  };

  await updateUser(updatedUser);

  return {
    statusCode: 200,
    body: JSON.stringify({
      message:
        "Profile updated successfully"
    })
  };
};

module.exports = {
  getProfile,
  updateProfile
};
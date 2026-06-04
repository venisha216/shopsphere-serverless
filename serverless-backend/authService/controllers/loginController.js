const { getUserByEmail } = require("../services/userService");
const { comparePassword } = require("../utils/password");
const { generateToken } = require("../utils/jwt");

const login = async (data) => {

  const { email, password } = data;

  if (!email || !password) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        message: "email and password required"
      })
    };
  }

  const user = await getUserByEmail(email);

  if (!user) {
    return {
      statusCode: 401,
      body: JSON.stringify({
        message: "Invalid credentials"
      })
    };
  }

  const validPassword = await comparePassword(
    password,
    user.passwordHash
  );

  if (!validPassword) {
    return {
      statusCode: 401,
      body: JSON.stringify({
        message: "Invalid credentials"
      })
    };
  }

  const token = generateToken({
    email: user.email,
    username: user.username,
    role: user.role || "USER"
  });

  return {
    statusCode: 200,
    body: JSON.stringify({
      token
    })
  };
};

module.exports = {
  login
};
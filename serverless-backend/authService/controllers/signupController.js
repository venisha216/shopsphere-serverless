const {
  getUserByEmail,
  createUser
} = require("../services/userService");

const {
  hashPassword
} = require("../utils/password");

const signup = async (data) => {

  const {
    username,
    email,
    password
  } = data;

  if (!username || !email || !password) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        message:
          "username, email and password are required"
      })
    };
  }

  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!passwordRegex.test(password)) {
    return {
      statusCode: 400,
      body: JSON.stringify({
        message:
          "Password must contain uppercase, lowercase, digit, special character and be at least 8 characters long"
      })
    };
  }

  const existingUser =
    await getUserByEmail(email);

  if (existingUser) {
    return {
      statusCode: 409,
      body: JSON.stringify({
        message: "User already exists"
      })
    };
  }

  const passwordHash =
    await hashPassword(password);

  const user = {
    email,
    username,
    passwordHash,
    role: "USER",
    createdAt:
      new Date().toISOString()
  };

  await createUser(user);

  return {
    statusCode: 201,
    body: JSON.stringify({
      message:
        "User created successfully"
    })
  };
};

module.exports = {
  signup
};
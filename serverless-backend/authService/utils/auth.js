const jwt = require("jsonwebtoken");

const verifyToken = (event) => {

  const authHeader =
    event.headers?.authorization ||
    event.headers?.Authorization;

  if (!authHeader) {
    return {
      success: false,
      response: {
        statusCode: 401,
        body: JSON.stringify({
          message:
            "Authorization token required"
        })
      }
    };
  }

  const token =
    authHeader.replace(
      "Bearer ",
      ""
    );

  try {

    const decoded =
      jwt.verify(
        token,
        process.env.JWT_SECRET
      );

    return {
      success: true,
      user: decoded
    };

  } catch {

    return {
      success: false,
      response: {
        statusCode: 401,
        body: JSON.stringify({
          message:
            "Invalid token"
        })
      }
    };
  }
};

module.exports = {
  verifyToken
};
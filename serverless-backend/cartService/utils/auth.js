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
          message: "Authorization token required"
        })
      }
    };
  }

  const token = authHeader.replace("Bearer ", "");
  try {

  console.log("TOKEN =", token);
  console.log("JWT_SECRET =", process.env.JWT_SECRET);

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET
  );

  console.log("DECODED =", decoded);

  return {
    success: true,
    user: decoded
  };

} catch (error) {

  console.log("JWT ERROR =", error);

  return {
    success: false,
    response: {
      statusCode: 401,
      body: JSON.stringify({
        message: "Invalid or expired token"
      })
    }
  };
}
  
};

module.exports = {
  verifyToken
};
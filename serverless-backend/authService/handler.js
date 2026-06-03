const { signup } = require("./controllers/signupController");
const { login } = require("./controllers/loginController");
const {
  getProfile,
  updateProfile
} = require("./controllers/profileController");

const {
  verifyToken
} = require("./utils/auth");
const addCors = (response) => {
  return {
    statusCode: response?.statusCode || 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "*",
      "Access-Control-Allow-Methods": "*"
    },
    body: response?.body || JSON.stringify(response || {})
  };
};

exports.handler = async (event) => {

  if (event.requestContext?.http?.method === "OPTIONS") {
    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "*",
        "Access-Control-Allow-Methods": "*"
      },
      body: ""
    };
  }

  try {

    const body = event.body ? JSON.parse(event.body) : {};

    switch (event.routeKey) {

      case "POST /signup":
        return addCors(await signup(body));

      case "POST /login":
        return addCors(await login(body));
      
      case "GET /profile": {
        const authResult = verifyToken(event);
        if (!authResult.success) {
          return addCors(
            authResult.response
          );
        }
        return addCors(
          await getProfile(
            authResult.user.email
          )
        );
      }
      case "PUT /profile": {
        const authResult = verifyToken(event);
        if (!authResult.success) {
          return addCors(
            authResult.response
          );
        }
        return addCors(
          await updateProfile(
            authResult.user.email,
            body
          )
        );
      }

      default:
        return addCors({
          statusCode: 400,
          body: JSON.stringify({
            message: "Invalid route"
          })
        });
    }

  } catch (error) {

    return addCors({
      statusCode: 500,
      body: JSON.stringify({
        message: "Server error",
        error: error.message
      })
    });
  }
};
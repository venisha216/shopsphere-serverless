const {
  addToCart,
  getCart,
  deleteFromCart
} = require("./controllers/cartController");
const { verifyToken } = require("./utils/auth");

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

  console.log("ROUTE:", event.routeKey);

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

      case "GET /cart": {
        const authResult = verifyToken(event);
        if (!authResult.success) {
          return addCors(authResult.response);
        }
        const userId = authResult.user.email;
        return addCors(
          await getCart(userId)
        );
      }

      case "POST /cart": {
        const authResult = verifyToken(event);
        if (!authResult.success) {
          return addCors(authResult.response);
        }
        body.userId = authResult.user.email;
        return addCors(await addToCart(body));
      }

      case "DELETE /cart/{productId}": {
        const authResult = verifyToken(event);
        if (!authResult.success) {
          return addCors(authResult.response);
        }
        const userId = authResult.user.email;
        return addCors(
          await deleteFromCart(
            userId,
            event.pathParameters?.productId
          )
        );
      }
      

      default:
        return addCors({
          statusCode: 400,
          body: JSON.stringify({
            message: "Invalid route",
            routeKey: event.routeKey
          })
        });
    }

  } catch (error) {
    console.log("ERROR:", error);

    return addCors({
      statusCode: 500,
      body: JSON.stringify({
        message: "Server error",
        error: error.message
      })
    });
  }
};
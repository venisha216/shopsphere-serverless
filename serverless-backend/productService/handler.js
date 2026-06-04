const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStock
} = require("./controllers/productController");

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

const isAdmin = (user) => {
  return user?.role === "ADMIN";
};

exports.handler = async (event) => {

  console.log("Inside handler!!!!!!!");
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

    const body = event.body
      ? JSON.parse(event.body)
      : {};

    switch (event.routeKey) {

      case "GET /":
        return addCors({
          statusCode: 200,
          body: JSON.stringify({
            message: "API is running"
          })
        });

      case "GET /products":
        return addCors(
          await getAllProducts(event)
        );

      case "GET /products/{id}":
        return addCors(
          await getProductById(
            event.pathParameters?.id
          )
        );

      case "POST /products": {

        const authResult =
          verifyToken(event);

        if (!authResult.success) {
          return addCors(
            authResult.response
          );
        }

        if (!isAdmin(authResult.user)) {
          return addCors({
            statusCode: 403,
            body: JSON.stringify({
              message:
                "Admin access required"
            })
          });
        }

        return addCors(
          await createProduct(body)
        );
      }

      case "PUT /products/{id}": {

        const authResult =
          verifyToken(event);

        if (!authResult.success) {
          return addCors(
            authResult.response
          );
        }

        if (!isAdmin(authResult.user)) {
          return addCors({
            statusCode: 403,
            body: JSON.stringify({
              message:
                "Admin access required"
            })
          });
        }

        return addCors(
          await updateProduct(
            event.pathParameters?.id,
            body
          )
        );
      }

      case "PUT /products/{id}/stock": {
        return addCors(
          await updateStock(
            event.pathParameters?.id,
            body.change
          )
        );
      }
      
      case "DELETE /products/{id}": {

        const authResult =
          verifyToken(event);

        if (!authResult.success) {
          return addCors(
            authResult.response
          );
        }

        if (!isAdmin(authResult.user)) {
          return addCors({
            statusCode: 403,
            body: JSON.stringify({
              message:
                "Admin access required"
            })
          });
        }

        return addCors(
          await deleteProduct(
            event.pathParameters?.id
          )
        );
      }

      case "GET /health":
        return {
          statusCode: 200,
          body: JSON.stringify({
            status: "ok",
            service: "product"
          })
        };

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
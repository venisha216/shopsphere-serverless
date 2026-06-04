const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");

const {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  DeleteCommand,
  GetCommand
} = require("@aws-sdk/lib-dynamodb");

const https = require("https");

const client = new DynamoDBClient({
  region: "ap-southeast-1"
});

const dynamo =
  DynamoDBDocumentClient.from(client);

const ORDERS_TABLE =
  "venisha-tf-orders";

const CART_TABLE =
  "venisha-tf-cart";

const getCartFromDynamo = async (
  userId
) => {

  const result =
    await dynamo.send(
      new GetCommand({
        TableName:
          CART_TABLE,
        Key: { userId }
      })
    );

  return (
    result.Item?.items || []
  );
};

const clearCart = async (
  userId,
  purchasedItems
) => {

  const existing =
    await dynamo.send(
      new GetCommand({
        TableName:
          CART_TABLE,
        Key: { userId }
      })
    );

  const currentItems =
    existing.Item?.items || [];

  const remainingItems =
    currentItems.filter(
      item =>
        !purchasedItems.includes(
          item
        )
    );

  await dynamo.send(
    new PutCommand({
      TableName:
        CART_TABLE,

      Item: {
        userId,
        items:
          remainingItems
      }
    })
  );
};

// Get products from Product Service
const getProductsFromService =
  () => {

    const url =
      process.env
        .PRODUCT_API_URL;

    return new Promise(
      (
        resolve,
        reject
      ) => {

        https
          .get(
            url,
            (res) => {

              let data = "";

              res.on(
                "data",
                chunk =>
                  data +=
                  chunk
              );

              res.on(
                "end",
                () => {

                  try {

                    resolve(
                      JSON.parse(
                        data
                      )
                    );

                  } catch (
                  err
                  ) {

                    reject(
                      err
                    );

                  }
                }
              );

            }
          )
          .on(
            "error",
            reject
          );

      }
    );
  };

// Reduce stock using Product Service
const reduceStockInProductService =
  (productId) => {

    const productApiUrl =
      process.env
        .PRODUCT_API_URL;

    const stockUrl =
      `${productApiUrl}/${productId}/stock`;

    return new Promise(
      (
        resolve,
        reject
      ) => {

        const data =
          JSON.stringify({
            change: -1
          });

        const url =
          new URL(
            stockUrl
          );

        const options = {
          hostname:
            url.hostname,

          path:
            url.pathname,

          method:
            "PUT",

          headers: {
            "Content-Type":
              "application/json",

            "Content-Length":
              Buffer.byteLength(
                data
              )
          }
        };

        const req =
          https.request(
            options,
            (res) => {

              let body =
                "";

              res.on(
                "data",
                chunk => {
                  body +=
                    chunk;
                }
              );

              res.on(
                "end",
                () =>
                  resolve(
                    body
                  )
              );

            }
          );

        req.on(
          "error",
          reject
        );

        req.write(
          data
        );

        req.end();

      }
    );
  };

// Create Order
const createOrder =
  async (body) => {

    console.log(
      "VERSION 3 WITH INVENTORY"
    );

    console.log(
      "BODY =",
      JSON.stringify(
        body
      )
    );

    const {
      userId,
      items,
      shippingAddress
    } = body;

    if (!userId) {

      return {
        statusCode:
          400,

        body:
          JSON.stringify({
            message:
              "userId required"
          })
      };
    }

    if (
      !shippingAddress
    ) {

      return {
        statusCode:
          400,

        body:
          JSON.stringify({
            message:
              "shippingAddress required"
          })
      };
    }

    const cartItems =
      await getCartFromDynamo(
        userId
      );

    console.log(
      "cartItems =",
      cartItems
    );

    if (
      !Array.isArray(
        cartItems
      ) ||
      cartItems.length ===
      0
    ) {

      return {
        statusCode:
          400,

        body:
          JSON.stringify({
            message:
              "Cart is empty"
          })
      };
    }

    const orderItems =
      items &&
        items.length > 0
        ? items
        : cartItems;

    const invalidItems =
      orderItems.filter(
        item =>
          !cartItems.includes(
            item
          )
      );

    if (
      invalidItems.length >
      0
    ) {

      return {
        statusCode:
          400,

        body:
          JSON.stringify({
            message:
              "Items not in cart",

            invalidItems
          })
      };
    }

    const products =
      await getProductsFromService();

    const outOfStock =
      orderItems.find(
        itemId => {

          const product =
            products.find(
              p =>
                p.id ===
                itemId
            );

          return (
            !product ||
            product.stock <=
            0
          );

        }
      );

    if (
      outOfStock
    ) {

      return {
        statusCode:
          400,

        body:
          JSON.stringify({
            message:
              "One or more items are out of stock"
          })
      };
    }

    let totalAmount =
      0;

    orderItems.forEach(
      itemId => {

        const product =
          products.find(
            p =>
              p.id ===
              itemId
          );

        if (
          product
        ) {

          totalAmount +=
            product.price;

        }

      }
    );

    const newOrder = {
      orderId:
        Date.now().toString(),

      userId,

      items:
        orderItems,

      totalAmount,

      shippingAddress
    };

    await dynamo.send(
      new PutCommand({
        TableName:
          ORDERS_TABLE,

        Item:
          newOrder
      })
    );

    // Reduce stock
    for (
      const itemId of orderItems
    ) {

      await reduceStockInProductService(
        itemId
      );

    }

    // Remove purchased items from cart
    await clearCart(
      userId,
      orderItems
    );

    return {
      statusCode:
        201,

      body:
        JSON.stringify(
          newOrder
        )
    };
  };

// Get Orders
const getOrders =
  async (userId) => {

    if (!userId) {

      return {
        statusCode:
          400,

        body:
          JSON.stringify({
            message:
              "userId is required"
          })
      };
    }

    const result =
      await dynamo.send(
        new ScanCommand({
          TableName:
            ORDERS_TABLE
        })
      );

    const userOrders =
      (
        result.Items ||
        []
      ).filter(
        o =>
          o.userId ===
          userId
      );

    return {
      statusCode:
        200,

      body:
        JSON.stringify(
          userOrders
        )
    };
  };

// Delete Order
const deleteOrder =
  async (
    orderId
  ) => {

    if (!orderId) {

      return {
        statusCode:
          400,

        body:
          JSON.stringify({
            message:
              "orderId required"
          })
      };
    }

    await dynamo.send(
      new DeleteCommand({
        TableName:
          ORDERS_TABLE,

        Key: {
          orderId
        }
      })
    );

    return {
      statusCode:
        200,

      body:
        JSON.stringify({
          message:
            "Order deleted",

          orderId
        })
    };
  };

module.exports = {
  createOrder,
  getOrders,
  deleteOrder
};
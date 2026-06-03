const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand
} = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({
  region: "ap-southeast-1"
});

const dynamo = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.USERS_TABLE;

const getUserByEmail = async (email) => {
  const result = await dynamo.send(
    new GetCommand({
      TableName: TABLE_NAME,
      Key: { email }
    })
  );

  return result.Item;
};

const createUser = async (user) => {
  await dynamo.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: user
    })
  );

  return user;
};
const updateUser = async (user) => {

  await dynamo.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: user
    })
  );

  return user;
};

const getUserProfile = async (email) => {

  const result = await dynamo.send(
    new GetCommand({
      TableName: TABLE_NAME,
      Key: { email }
    })
  );

  return result.Item;
};
module.exports = {
  getUserByEmail,
  createUser,
  updateUser,
  getUserProfile
};
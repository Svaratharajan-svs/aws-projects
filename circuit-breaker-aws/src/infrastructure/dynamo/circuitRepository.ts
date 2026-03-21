import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import type { CircuitRecord } from "../../types/circuit.js";

const dynamoClient = new DynamoDBClient({});
const client = DynamoDBDocumentClient.from(dynamoClient);
const TABLE = process.env.CIRCUIT_TABLE!;

class CircuitRepository {
  async get(service: string): Promise<CircuitRecord> {
    const result = await client.send(new GetCommand({
      TableName: TABLE,
      Key: { service }
    }));

    return result.Item as CircuitRecord || {
      service,
      state: "CLOSED",
      failureCount: 0
    };
  }

  async save(record: CircuitRecord) {
    await client.send(new PutCommand({
      TableName: TABLE,
      Item: record
    }));
  }
}

export { CircuitRepository };
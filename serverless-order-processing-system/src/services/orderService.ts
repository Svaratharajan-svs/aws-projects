import { Order } from "../models/order";
import { ddb } from "../utils/dynamoClients";
import { PutCommand, GetCommand, UpdateCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";




export class OrderService {
    private tableName: string;

    constructor(tableName: string) {
        this.tableName = tableName;
    }

    async createOrder(order: Order): Promise<void> {
        await ddb.send(new PutCommand({
            TableName: this.tableName,
            Item: order
        }));
    }

    async getOrder(orderId: string): Promise<Order | null> {
        const result = await ddb.send(new GetCommand({
            TableName: this.tableName,
            Key: { orderId }
        }));
        return result.Item as Order || null;
    }

    async updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
        await ddb.send(new UpdateCommand({
            TableName: this.tableName,
            Key: { orderId },
            UpdateExpression: 'set #s = :s',
            ExpressionAttributeNames: { '#s': 'status' },
            ExpressionAttributeValues: { ':s': status }
        }));
    }

    async deleteOrder(orderId: string): Promise<void> {
        await ddb.send(new DeleteCommand({
            TableName: this.tableName,
            Key: { orderId }
        }));
    }
}
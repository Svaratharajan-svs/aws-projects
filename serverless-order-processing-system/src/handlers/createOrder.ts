import { APIGatewayProxyHandler } from "aws-lambda";
import { v4 as uuid } from "uuid";
import { OrderService } from "../services/orderService";
import { SFNClient, StartExecutionCommand } from "@aws-sdk/client-sfn";
import { Status } from "../models/common";

const sfn = new SFNClient({});

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");

    if (!body.userId || !body.amount) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "Invalid request body" }),
      };
    }

    const orderService = new OrderService(process.env.ORDERS_TABLE!);
    const orderId = uuid();

    const order = {
      orderId,
      userId: body.userId,
      amount: body.amount,
      status: Status.PENDING,
    };

    console.log("IS_OFFLINE:", process.env.IS_OFFLINE);
    console.log("STATE_MACHINE_ARN:", process.env.STATE_MACHINE_ARN);

    await orderService.createOrder(order);

    // Skip Step Function in offline
    if (process.env.IS_OFFLINE !== "true") {
      if (!process.env.STATE_MACHINE_ARN) {
        console.warn("STATE_MACHINE_ARN not set, skipping execution");
      } else {
        await sfn.send(
          new StartExecutionCommand({
            stateMachineArn: process.env.STATE_MACHINE_ARN,
            input: JSON.stringify(order),
          })
        );
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify(order),
    };
  } catch (error: any) {
    console.error("Handler error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Internal server error",
        error: error.message,
      }),
    };
  }
};


import { APIGatewayProxyHandler } from "aws-lambda";
import { v4 as uuid } from "uuid";
import { OrderService } from "../services/orderService";
import { SFNClient, StartExecutionCommand } from "@aws-sdk/client-sfn";
import { Status } from "../models/common";

const sfn = new SFNClient({});

export const handler: APIGatewayProxyHandler = async (event) => {
  const body = JSON.parse(event.body || "{}");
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

  // ✅ Skip Step Function in offline mode
  if (process.env.IS_OFFLINE === "true") {
    console.log("Skipping Step Function (offline mode)");
  } else {
    if (!process.env.STATE_MACHINE_ARN) {
      throw new Error("STATE_MACHINE_ARN is not defined");
    }

    await sfn.send(
      new StartExecutionCommand({
        stateMachineArn: process.env.STATE_MACHINE_ARN,
        input: JSON.stringify(order),
      })
    );
  }

  return {
    statusCode: 200,
    body: JSON.stringify(order),
  };
};

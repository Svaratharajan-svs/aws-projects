import { Status } from "../models/common";
import { OrderService } from "../services/orderService";
import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const sns = new SNSClient({});

export const handler = async (event: any) => {
  console.log("Completing order:", event.orderId);

  const orderService = new OrderService(process.env.ORDERS_TABLE!);

  await orderService.updateOrderStatus(event.orderId, Status.COMPLETED);

  await sns.send(
    new PublishCommand({
      TopicArn: process.env.ORDER_TOPIC,
      Message: JSON.stringify({
        message: "Order completed",
        orderId: event.orderId,
      }),
    })
  );

  return event;
};

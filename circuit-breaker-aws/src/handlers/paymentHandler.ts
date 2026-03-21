import { APIGatewayProxyHandler } from "aws-lambda";
import { PaymentService } from "../application/paymentService";

const service = new PaymentService();

export const handler: APIGatewayProxyHandler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const result = await service.process(body.amount || 100);

    return {
      statusCode: 200,
      body: JSON.stringify(result)
    };
  } catch (err: any) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: err.message
      })
    };
  }
};
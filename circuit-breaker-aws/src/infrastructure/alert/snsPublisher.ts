import { SNSClient, PublishCommand } from "@aws-sdk/client-sns";

const client = new SNSClient({});
const TOPIC_ARN = process.env.SNS_TOPIC_ARN!;

export async function sendAlert(message: string) {
  await client.send(
    new PublishCommand({
      TopicArn: TOPIC_ARN,
      Message: message,
      Subject: "Circuit Breaker OPEN Alert"
    })
  );
}
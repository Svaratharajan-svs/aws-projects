import { evaluateState, onFailure, onSuccess } from "../domain/circuitBreaker.js";
import { sendAlert } from "../infrastructure/alert/snsPublisher.js";
import { CircuitRepository } from "../infrastructure/dynamo/circuitRepository.js";
import { PaymentClient } from "../infrastructure/external/paymentClient.js";
import { SFNClient, StartExecutionCommand } from "@aws-sdk/client-sfn";
export class PaymentService {
  private repo = new CircuitRepository();
  private client = new PaymentClient();
  private sfnClient = new SFNClient();

  async process(amount: number) {
    let record = await this.repo.get("payment-service");

    record = evaluateState(record);

    if (record.state === "OPEN") {
  await sendAlert("Circuit is OPEN for payment-service");

  await this.sfnClient.send(
    new StartExecutionCommand({
      stateMachineArn: process.env.STATE_MACHINE_ARN!,
      input: JSON.stringify({ service: "payment-service" })
    })
  );

  return {
    status: "FALLBACK",
    message: "Service temporarily unavailable"
  };
}

    try {
      const result = await this.client.charge(amount);

      record = onSuccess(record);
      await this.repo.save(record);

      return { status: result };
    } catch (err) {
      record = onFailure(record);
      await this.repo.save(record);

      throw err;
    }
  }
}
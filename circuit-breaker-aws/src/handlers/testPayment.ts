import { PaymentClient } from "../infrastructure/external/paymentClient";
import { CircuitRepository } from "../infrastructure/dynamo/circuitRepository";
import { onSuccess } from "../domain/circuitBreaker";

export const handler = async () => {
  const client = new PaymentClient();
  const repo = new CircuitRepository();

  const record = await repo.get("payment-service");

  try {
    await client.charge(100);

    const updated = onSuccess(record);
    await repo.save(updated);

    return { status: "CLOSED" };
  } catch {
    throw new Error("Still failing");
  }
};
export class PaymentClient {
  async charge(amount: number): Promise<string> {
    // simulate random failures
    if (Math.random() < 0.6) {
      throw new Error("Payment provider failure");
    }
    return "PAYMENT_SUCCESS";
  }
}
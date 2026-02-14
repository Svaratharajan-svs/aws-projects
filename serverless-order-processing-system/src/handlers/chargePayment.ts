export const handler = async (event: any) => {
  console.log("Charging payment for order:", event.orderId);

  // simulate payment
  return {
    ...event,
    paymentStatus: "SUCCESS",
  };
};

export const handler = async (event: any) => {
  console.log("Reserving inventory for:", event.orderId);

  return {
    ...event,
    inventoryStatus: "RESERVED",
  };
};

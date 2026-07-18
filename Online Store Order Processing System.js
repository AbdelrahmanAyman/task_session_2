function process_Orders(orders) {
  let totalRevenue = 0;
  let successfulOrders = 0;
  let processedOrdersCount = 0;
  
  let consecutiveSkips = 0;
  let totalStockFailures = 0;
  let stopMessage = "";

  for (let i = 0; i < orders.length; i++) {
    let order = orders[i];

    if (!order.stockAvailable) {
      totalStockFailures++;
    }

    let isCancelledOrInvalid = order.status === "cancelled" || order.status === "invalid";
    let isStockMissing = !order.stockAvailable;

    if (isCancelledOrInvalid || isStockMissing) {
      consecutiveSkips++;
    } else if (order.status === "valid" && order.stockAvailable) {
      totalRevenue += order.amount;
      successfulOrders++;
      consecutiveSkips = 0; 
    }

    processedOrdersCount++;

    if (consecutiveSkips === 3 || totalStockFailures === 3) {
      stopMessage = "System stopped due to critical failure";
      break;
    }
  }

  return {
    totalRevenue: totalRevenue,
    successfulOrders: successfulOrders,
    processedOrdersCount: processedOrdersCount,
    stopMessage: stopMessage || undefined
  };
}

const Orders = [
  { id: 1, status: "valid", stockAvailable: true, amount: 100 },
  { id: 2, status: "cancelled", stockAvailable: true, amount: 50 },
  { id: 3, status: "valid", stockAvailable: false, amount: 200 },
  { id: 4, status: "invalid", stockAvailable: true, amount: 30 },
  { id: 5, status: "valid", stockAvailable: true, amount: 150 }
];

console.log(process_Orders(Orders));
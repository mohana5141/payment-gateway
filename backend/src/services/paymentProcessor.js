function sleep(ms) {
  return new Promise(res => setTimeout(res, ms));
}

async function processPayment(method) {
  const testMode = process.env.TEST_MODE === "true";

  let delay = 5000 + Math.random() * 5000;
  let successRate = method === "upi" ? 0.9 : 0.95;

  if (testMode) {
    delay = parseInt(process.env.TEST_PROCESSING_DELAY || 1000);
    const forced = process.env.TEST_PAYMENT_SUCCESS;
    return new Promise(async resolve => {
      await sleep(delay);
      resolve(forced !== "false");
    });
  }

  await sleep(delay);
  return Math.random() < successRate;
}

module.exports = processPayment;

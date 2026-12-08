const delay = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));

export default async function notificationListener({ trackingId, destinationCity, customerEmail }) {
  const timestamp = () => new Date().toISOString();
  try {
    console.log(`[NOTIFY] start ${timestamp()} trackingId=${trackingId} destinationCity=${destinationCity} customerEmail=${customerEmail}`);
    await delay(2000);
    console.log(`[NOTIFY] done ${timestamp()} trackingId=${trackingId} customerEmail=${customerEmail}`);
  } catch (error) {
    console.error(`[NOTIFY] error ${timestamp()} trackingId=${trackingId}: ${error.message}`);
  }
}

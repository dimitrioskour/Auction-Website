import cron from 'node-cron';
import { closeExpiredListings,  cleanupExpiredTokens } from './utils/jobs.js';

// Run every minute
cron.schedule('* * * * *', async () => {
  try {
    await closeExpiredListings();
  } catch (err) {
    console.error('Error closing expired listings:', err);
  }
});

// Run everyday at midnight
cron.schedule("0 0 * * *", async () => {
  console.log("Running scheduled cleanup...");
  await cleanupExpiredTokens();
});

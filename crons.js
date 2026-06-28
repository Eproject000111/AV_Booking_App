const cron = require('node-cron');
const path = require("path");
const deleteOldLogs = require('./helpers/common.helper');

const LOG_DIR = path.join(__dirname, './logs');

(async function(){
  cron.schedule('*/5 * * * * *', async () => {
    console.log('Running log cleanup...');
    await deleteOldLogs(LOG_DIR, 2);
  });
})()

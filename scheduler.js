const createLogger = require('./logger');
const config = require('./config');

const log = createLogger();

log("scheduler.js started");

function scheduleTask(name, interval, task) {
  setInterval(() => {
    log(`Task: ${name}`);
    task();
  }, interval);
}

scheduleTask("checker", config.interval, () => {
  log("running");
});
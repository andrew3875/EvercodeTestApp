const config = require('./config');

function createLogger() {
  return function(message) {
    const formattedMessage = `[${config.appName}] ${message}`;
    console.log(formattedMessage);
  };
}

module.exports = createLogger;
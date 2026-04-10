const { setupServer } = require('msw/node');
const { handlers } = require('./handlers.js');
module.exports.server = setupServer(...handlers);

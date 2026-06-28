const middlewareList = ()=>{
    let middleware = {};
    middleware['ApiAccessConfig'] = require('./ApiConfigAndAccessCheck.middleware');
    middleware['Auth'] = require('./auth.middleware');
    middleware['Response'] = require('./response.middleware');
    middleware['Logger'] = require('./logger.middleware');
    middleware['globalErrorHandler'] = require('./globalErrorHandler');
    return middleware;
}

module.exports = middlewareList();
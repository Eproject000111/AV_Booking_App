const _ = require('lodash');
const lib = require('../libraries/library'); 
const { writeLog } = require('../helpers/common.helper');

module.exports = (options) => {
    return async (req, res, next) => {
        //Note: Do not write any login outside sendResponse

        /**
         * contentType : text/plain,text/html,application/json
         * returnMethod : json,jsonp,send,write
         * @param {*} data //pass result (send to client side data) here
         * @param {*} params //{contentType:'',returnMethod:'',httpCode:'',isSendWithHttpCode:false,overrideResponseTemplate:false}
         * @returns 
         */
        
        res.sendResponse = (data,params={}) => {

            res.header("Cross-Origin-Resource-Policy", 'same-site');
            let statusCode = data['statusCode'];
            delete data['statusCode'];

            let templateResponse = lib.response(req,data);

            return res.status(statusCode).json(templateResponse);
        }

        next();
    }
}
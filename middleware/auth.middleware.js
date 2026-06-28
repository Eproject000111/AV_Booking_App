const lib = require('../libraries/library')
const _ = require('lodash');
const mdb  = require('../models/index.models');
const constantFile = require('../config/const');


let isAdminCheck = () => {

    return async (req, res, next) => {
        // const hash = req.headers["x-request-hash"];   // token generated on login time

        let loggedInUser = req.userSessionData;
    
        if(loggedInUser){
            try{
                if(!loggedInUser || (loggedInUser['role'] && loggedInUser['role'] != 'ADMIN')){
                    // if not admin
                    return res.send("Only Access allow to admin! #IAC");
                }
    
                // if admin, pass to the next function call
                next()
    
            }
            catch(error){
                return res.status(401).json({ msg: "Invalid User Session Data", err: error.message });     
            }
    
        }
        else{
            return res.status(400).json({ msg: "User Session Data Not Found! #IAC"});
        }

    }
}

const authCheck = () => {

    return async (req,res,next) => {
         //ByPass Section
        req.isPublicRequest = false;

        let filterUrl = (req.url).split('?');

        let bypassRoutes = constantFile['BYPASSROUTES'];

        if((bypassRoutes).includes(filterUrl[0]) ){
            req.isPublicRequest = true;
        }

        if(!req.isPublicRequest){

            req.ipaySessionData = {};

            if (!req.session.userId) {
                return res.sendResponse({
                    resp: 0,
                    statusCode: 401,
                    msg: 'User Logout!',
                });
            }

             const user = await mdb['User'].findById(req.session.userId)
                .populate({
                    path: "role_id",
                }).lean();

            const {role_id, ...rest} = user ?? {};

            let result = {
                ...rest,
                role: role_id?.name ?? '',
                role_id: role_id?._id ?? ''
            }
    
            // let sessionData = req.session.user;

            if (!result || result.activeSessionId !== req.sessionID) {
                req.session.destroy();
                // return res.status(401).json({ msg: "Session expired" });
                return res.sendResponse({
                    resp: 0,
                    status: 401,
                    msg: 'Session expired!',
                });
            }
    
           /*  if (!sessionData) {
                return res.sendResponse({
                    resp: 0,
                    status: 401,
                    msg: 'Session expired!',
                });
            } */
    
            req.userSessionData = result;
        }


        /* const hash = req.headers["x-request-hash"];   // token generated on login time

        if (!hash) {
            
            return res.sendResponse({
                resp: 0,
                msg: 'x-request-hash required!',
            });
        } */

       /*  try {
            const decoded = lib.verifyToken(hash);
            let decodeUserInfo = {...decoded};
            const user = await mdb['User'].findById(decoded.id)
            .populate({
                path: "role_id",
            });

            if(!user || !user['role_id']){
                return res.send("error to fetch user or role! #UAC");
            }

            decodeUserInfo['roleType'] = user['role_id']['name'];
            decodeUserInfo['roleId'] = user['role_id']['id'];

            req.loggedInUser = decodeUserInfo;
        } 
        catch (err) {
            return res.sendResponse({
                resp:0,
                msg: err.message,
                data:null,
                actCode : null
            });
        } */
        next();
    }

}

module.exports = {
    authCheck,
    isAdminCheck
}
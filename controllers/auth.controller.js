const lib = require("../libraries/library")
const AppError = require('../utils/appErrors');
const bcrypt = require("bcryptjs");
const {sendSms} = require("../helpers/mobile");
const mdb  = require('../models/index.models')

const registerUser = async (req,res,next) => {
    const {name, mobile, roleId, address1, address2} = req['body'];
    try{
        if(!name || !mobile || !roleId){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'Parameter Missing !',
                data: null
            })
        }

        let payload = {
            name: name,
            role_id: roleId.toString(),
            mobile_number: mobile
        }

        let userData = await mdb.User.create(payload);

        let userAddInfo = {};

        /* if(address1 || address2){
            let addressPayload = {
                user_id: userData['id'],
                address1: address1 ?? '',
                address2: address2 ?? ''
            }

            req['payload'] = addressPayload;

            userAddInfo = await addUserAddress(req, res);
        } */
        return res.sendResponse({
            resp: 1,
            statusCode: 201,
            actCode: null,
            msg: 'User Created Successfully!',
            records: null
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

const addUserAddress = async (req, res) => {

    let payload = req['payload'] ?? {};

    if((!'id' in payload)){

        return res.sendResponse({
            resp: 0,
            actCode: null,
            msg: 'Error in generating payload #AUA',
            records: null
        })
    }

    let address = await mdb.Address.create(payload);

    if(!address){
        return res.sendResponse({
            resp: 0,
            actCode: null,
            msg: 'Internal Server error #AUA',
            records: null
        })
    }

    return res.sendResponse({
        resp: 1,
        actCode: null,
        msg: 'Address added successfully!',
        records: address
    })
}

const loginUser = async(req,res,next) => {

    const {mobile, password} = req['body'];

    try{
        if(!mobile || !password){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                msg: 'Mobile or Password Required!',
            })
        }
        
        let userInfo = await mdb.User.findOne({ mobile_number: mobile }).
        populate("role_id");

        if (!userInfo) {
            return res.sendResponse({
                resp: 0,
                statusCode: 404,
                msg: 'User Not Exits!'
            })
        }

        let decodePassword = await bcrypt.compare(password, userInfo['password']);

        if(!decodePassword){
            return res.sendResponse({
                resp: 0,
                statusCode: 401,
                msg: 'Password incorrect! #LU',
            })
        }

        // 👉 Check old session
        if (userInfo.activeSessionId) {
            // destroy old session from DB
            await req.sessionStore.destroy(userInfo.activeSessionId);
        }

       /*  let loggedInUserData = {
            id: userInfo['id'],
            name: userInfo['name'],
            mobile: userInfo['mobile_number'],
        }

        let tokenPayload = {
            ...loggedInUserData,
            exp: Date.now() + (24*60*60*1000) // 24h
        }

        const token = lib.generateToken(tokenPayload);

        let updsUserInfo = await mdb.User.findOneAndUpdate({ mobile_number: mobile }, { token: token },{ returnDocument: 'after' }); */

        req.session.userId = userInfo._id.toString();
        // req['session']['user'] = userInfo;

         // 👉 save new session id
        userInfo.activeSessionId = req.sessionID;
        await userInfo.save();

        // console.log(req)

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'Loggedin Successfully!',
            records: {
                metaData: {
                    pagination: null
                },
                data: userInfo
            }
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

const loggedInUserData = async(req,res,next) => {
    try{
        let userSessionData = req['userSessionData'];

        if(userSessionData){
            return res.sendResponse({
                resp: 1,
                statusCode: 200,
                actCode: null,
                msg: 'Loggedin User!',
                records: {
                    metaData: {
                        pagination: null
                    },
                    data: userSessionData
                }
            })
        }
        else{
            return res.sendResponse({
                resp: 0,
                statusCode: 401,
                msg: 'User Logout!',
            })
        }


    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

const generateUserPassword = async (req, res, next) => {
    const {userId, password} = req['body'];
    
    let hashPassword = await bcrypt.hash(password, 10);

    let userInfo = await mdb.User.findOneAndUpdate(
        {_id: userId},
        { $set: 
            { 
                password: hashPassword,
                is_password_generated: 1,
                decrypted_password: password
            } 
        },
        { returnDocument: 'after' } 
    )

    if(!userInfo){
        return res.sendResponse({
            resp: 0,
            statusCode: 404,
            msg: 'Error in user updation! #GUP',
        })
    }

     return res.sendResponse({
        resp: 1,
        statusCode:200,
        actCode: null,
        msg: 'Data Updated Successfully!',
        records: {
            metaData: null,
            data: userInfo
        }
    })



}

// Otp service not worked currently, if required modified it

// const sendOTP = async (req, res, next) => {
//     try {
//         const {mobile} = req.body;
//         const otp = lib.generateOTP();
//         const expiry = Date.now() + 1 * 60 * 1000; // valid for 1 minutes

//         let msgBody = `Hello ${'XYZ'},OTP : ${otp}, only valid for 1 min`;

//         let smsResp = await sendSms(req,msgBody);

//         // await sendEmail(
//         //     email,
//         //     "Your OTP Code",
//         //     `Your OTP is: ${otp}. It is valid for 1 minutes.`
//         // );
        
//         if(!smsResp['resp']) {
//             return res.sendResponse({
//                 resp: 0,
//                 msg: smsResp['msg']
//             })
//         }       

//         smsResp['data'] = {
//             otp: otp,
//             otp_expired_at: expiry
//         }

//         return smsResp;

//     } catch (err) {
//         next(new AppError(err.message, 400));
//     }
// };

// exports.verifyOTP = async (req, res) => {
//     let db = res['dbContainer']['Ed_Fin_app'];
//     try {

//         const { email, otp } = req.body;

//         if(!email || !otp){
//             return res.sendResponse({ 
//                 resp: 0, 
//                 msg: "Something went wrong!" 
//             });
//         }
    
//         const user = await Users.findOne({ where: { email } });
    
//         if (!user) {
//             return res.sendResponse({ 
//                 resp: 0, 
//                 msg: "User not found!" 
//             });
//         }

//         if (user.otp !== otp) {
//             return res.loanResponse({ 
//                 resp: 0,
//                 msg: "Invalid OTP" 
//             });
//         }
    
//         if (Date.now() > user.otp_expired_at) {
//             return res.loanResponse({ 
//                 resp: 0, 
//                 msg: "OTP expired" 
//             });
//         }

//         let dataToUpdate = {};

//         if(user['isVerified'] != '1'){
//             dataToUpdate = {
//                 isVerified: "1",
//                 otp: null,
//                 otp_expired_at: null,
//                 mobile_verify: "1",
//                 mobile_verified_at: Date.now(),
//             }
//         }
//         else{
//             dataToUpdate = {
//                 otp: null,
//                 otp_expired_at: null,
//             }
//         }

//         let isDataUpdate = await db.user.update(dataToUpdate,{ where: { email } });

//         if(!isDataUpdate){
//             return res.loanResponse({ 
//                 resp: 0, 
//                 msg: isDataUpdate+'#VF'
//             });
//         }

//         let updatedData = await db.user.findOne({ where: { email },raw: true });

//         let tokenPayload = {
//             ...updatedData,
//             exp: Date.now() + (24*60*60*1000) // 24h
//         }

//         const token = lib.generateToken(tokenPayload);

//         let responseData = { 
//             id: updatedData.id,
//             name: updatedData.name,
//             email: updatedData.email,
//             mobile: updatedData.mobile,
//             isUserVerify: updatedData.isVerified,
//             role: updatedData.role,
//             token: token
//         };
  
//         return res.loanResponse({
//             resp: 1,
//             msg: "OTP verified successfully",
//             data: responseData
//         });
//     } 
//     catch (err) {
//         next(new AppError(err.message, 400));
//     }
// };




module.exports = {
    registerUser,
    loginUser,
    generateUserPassword,
    loggedInUserData
}
const lib = require("../libraries/library")
const AppError = require('../utils/appErrors');
const mdb  = require('../models/index.models');
const _ = require('lodash');

const dashboardAnalytics = async (req,res,next) => {
    try{
        let analyticsData = {
            "totalUpcomingBooking": 0,
            "totalExpiredBooking": 0,
            "bookingCancel": 0,
            "subAdminUser": 0,
            "bookingUser": 0
        };

        let bookingData = await mdb['Booking'].find();
        let userData = await mdb['User'].find()
        .populate({
            path: "role_id",
        });

        
        if(bookingData.length > 0){

            let cancelBooking = [];
            let upcomingBooking = [];
            let expiredBooking = [];
            
            for(let bookingItem of bookingData){
                if(bookingItem['is_active'] && new Date(bookingItem['date'])  > new Date()){
                    upcomingBooking.push(bookingItem);
                }
                else if(new Date(bookingItem['date']) < new Date()){
                    expiredBooking.push(bookingItem);
                }
                else if(bookingItem['is_cancel']){
                    cancelBooking.push(bookingItem);
                }
                else{}
            }

            analyticsData['bookingCancel'] = cancelBooking.length;
            analyticsData['totalExpiredBooking'] = expiredBooking.length;
            analyticsData['totalUpcomingBooking'] = upcomingBooking.length;
        }
        
        if(userData.length > 0){
            let subAdminUser = [];
            let customer = [];
            
            for(let user of userData){
                if(user['role_id'] && user['role_id']['name'] == 'CUSTOMER'){
                    customer.push(user)
                }
                else if(user['role_id'] && user['role_id']['name'] == 'SUB_ADMIN'){
                    subAdminUser.push(user)
                }
                else{}
            }

            analyticsData['subAdminUser'] = subAdminUser.length;
            analyticsData['bookingUser'] = customer.length;
        }

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'Fetched Data Successfully!',
            records: {
                data: analyticsData
            }
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}


module.exports = {
    dashboardAnalytics
}
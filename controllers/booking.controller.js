const lib = require("../libraries/library")
const AppError = require('../utils/appErrors');
const mdb  = require('../models/index.models');
const _ = require('lodash');

const addBooking = async (req, res, next) => {
    try{
        const {name, description, isActive} = req['body'];
        if(!name){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                msg: 'Parameter Missing !',
                actCode: null,
                data: null
            })
        }

        let payload = {
            name: name,
            is_active: isActive ?? 0,
            description: description
        }

        let bookingData = await mdb['Booking'].create(payload);

        return res.sendResponse({
            resp: 1,
            statusCode: 201,
            actCode: null,
            msg: 'Booking Added Successfully!',
            data: bookingData
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }

}

const userHasBooking = async (req, res, next) => {
    try{
        const {userId, bookingId, date, addressFrom, addressTo, isActive, bookingReason} = req['body'];
        if(!userId || !bookingId || !date || !addressFrom){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'Parameter Missing !',
                data: null
            })
        }

        let payload = {
            user_id: userId,
            booking_id: bookingId,
            date: !_.isDate(date)? Date.now(): date,
            address_from: addressFrom,
            address_to: addressTo ?? null,
            is_active: isActive ?? 0,
            booking_reason: bookingReason ?? null
        }

        let bookingData = await mdb['userHasBooking'].create(payload)

        return res.sendResponse({
            resp: 1,
            statusCode: 201,
            actCode: null,
            msg: 'Booking Added Successfully!',
            records: bookingData
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }

}

const getBookingTypeList = async (req, res, next) => {
    try{
        let bookingList = await mdb['Booking'].find();

        return res.sendResponse({
            resp: 1,
            actCode: null,
            statusCode: 200,
            msg: 'Data fetched successfully!',
            records: {
                metaData: null,
                data: bookingList
            }
        });

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }

}

const getUserBookingList = async (req, res, next) => {
    try{
        const search = req.query.search || "";
        let page = req.query['page'] || 1;
        let limit = req.query['limit'] || 10;
        let offset = (page - 1)*limit;
    
        const searchableFields = [
            /*  "name",
            "role_id",
            "mobile_number" */
        ];
    
        let query = {};
    
        if (search) {
            query.$or = searchableFields.map(field => ({
                [field]: { $regex: search, $options: "i" } // case-insensitive search
            }));
        }

        const [rows, count] = await Promise.all([
            mdb['userHasBooking'].find(query)
            .populate({
                path: 'user_id',
                select: 'name mobile_number role_id mobileNo_verify mobileNo_verified_at'
            })
            .populate('booking_id')
                /* .select(
                    "name role_id mobile_number createdAt updatedAt deleted_by"
                ) */
                .skip(offset)
                .limit(limit)
                .sort({ createdAt: -1 }) // optional sorting
                .lean(),
            mdb['userHasBooking'].countDocuments(query)
        ]);

        if (!rows || rows.length === 0) {
            throw new Error('Booking Not Found #GBL!');
        }
        
        let result = rows.map((item) => {

            const {user_id, booking_id, ...rest} = item;

            return {

                ...rest,

                userName: user_id?.name ?? '',

                mobileNumber: user_id?.mobile_number ?? '',

                bookingType: booking_id?.name ?? '',

                bookingDescription: booking_id?.description ?? ''
            };
        });

        return res.sendResponse({
            resp: 1,
            actCode: null,
            statusCode: 200,
            msg: 'Data fetched successfully!',
            records: {
                metaData: {
                    pagination: {
                        totalRecords: count.toString(),
                        currentPage: page.toString(),
                        totalPage: Math.ceil(count / limit).toString(),
                        limit: limit.toString()
                    }
                },
                data: result
            }
        });

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }

}

const deleteBooking = async(req,res,next) => {
     try{
        const deletedId = req['query']['id'];

        if(!deletedId){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'required Sidebar Id! ',
                data: null
            })
        }
    
        const deletedData = await mdb['userHasBooking'].deleteOne({id: deletedId});
    
            return res.sendResponse({
                resp: 1,
                statusCode: 200,
                actCode: null,
                msg: 'Deleted Successfully!',
                records: deletedData
            });
    
        }
        catch(error){
            console.log(error.stack)
            next(new AppError(error.message));
        }
}

module.exports = {
    addBooking,
    getUserBookingList,
    deleteBooking,
    userHasBooking,
    getBookingTypeList
}
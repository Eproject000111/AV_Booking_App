const lib = require("../libraries/library")
const AppError = require('../utils/appErrors');
const mdb  = require('../models/index.models');
const _ = require('lodash')

const getAllUser = async(req,res,next) => {
    const search = req.query.search || "";
    let page = req.query['page'] || 1;
    let limit = req.query['limit'] || 10;
    let offset = (page - 1)*limit;
    let isFilterRemove = false;

    if(req.query['isFilterRemove']){
        isFilterRemove = true;
        limit = 100;
        offset = 0;
    }

    const searchableFields = [
        "name",
        "role_id",
        "mobile_number"
    ];

    let query = {
        is_deleted: 0
    };

    if (!isFilterRemove && search) {
        query.$or = searchableFields.map(field => ({
            [field]: { $regex: search, $options: "i" } // case-insensitive search
        }));
    }

    try{
         const [rows, count] = await Promise.all([
            mdb['User'].find(query).populate('role_id')
                .select(
                    "name role_id mobile_number createdAt updatedAt is_password_generated"
                )
                .skip(offset)
                .limit(limit)
                .sort({ createdAt: -1 }) // optional sorting
                .lean(),
            mdb['User'].countDocuments(query)
        ]);

        let result = rows.map((item) => {

            const {role_id, ...rest} = item;

            return {

                ...rest,

                role: role_id?.name ?? '',
            };
        });

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'Data fetched successfully!',
            records: {
                metaData: {
                    pagination: {
                        totalRecords: count.toString(),
                        currentPage: page.toString(),
                        totalPage: Math.ceil(count / limit).toString(),
                        // limit: limit.toString()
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

const deleteUser = async(req, res, next) => {

    let loggedInUser = req['userSessionData'];

    try{

        const deletedUserId = req['query']['userId'];

        if(!deletedUserId){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'required userId!',
                data: null
            });
        }

        if(_.isEqual(deletedUserId, loggedInUser['_id'].toString())){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                msg: 'Deletion not allowed #DU1!',
                description: ''
            });
        }

        const userDelete = await mdb['User'].updateOne(
            { _id: deletedUserId },
            {
                $set: {
                    is_deleted: 1,
                    deleted_at: new Date(),
                    deleted_by: loggedInUser?._id || null
                }
            }
        );

        if(!userDelete.modifiedCount){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                msg: 'Deletion not performed due to some error!',
                description: ''
            });
        }

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'User deleted successfully!',
            records: null
        });

    }
    catch(error){
        console.log(error.stack);
        next(new AppError(error.message));
    }
}

const getAddressToUser = async(req, res, next) => {
    try{
        const userId = req['query']['userId'];

        if(!userId){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'required userId! ',
                data: null
            })
        }

        const roleIds = ['1'];

        if(!roleIds.includes(req['loggedInUser']['role_id'].toString())){
            return res.sendResponse({
                resp: 0,
                statusCode: 401,
                msg: 'Deletion Not Allowed #DU1!',
                actCode : null,
                data: null
            });
        }

        const userDelete = await mdb['User'].deleteOne({id: deletedUserId});

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'User deleted successfully!',
            records: userDelete
        });

    }
    catch(error){
        console.log(error.stack)
        next(new AppError(error.message));
    }
}

module.exports = {
    getAllUser,
    deleteUser
}
const lib = require("../libraries/library")
const AppError = require('../utils/appErrors');
const mdb  = require('../models/index.models');
const _ = require('lodash');

let getRole = async (req, res, next) => {
    try{
        let roleData = await mdb['Role'].find()

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'Fetched Data Successfully',
            records: {
                data: roleData
            }
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

let AddRole = async (req, res, next) => {
    try{
        let {roleName} = req['body'];

        if(!roleName){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'Parameter Missing !',
                data: null
            })
        }

        let payload = {
            name: roleName
        }
        
        let permData = await mdb['Role'].create(payload);

        return res.sendResponse({
            resp: 1,
            statusCode: 201,
            actCode: null,
            msg: 'Data Inserted Successfully',
            records: permData
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

let deleteRoleHasPerm = async (req, res, next) => {
    try{
        const deletedUserId = req['query']['id'];

        if(!deletedUserId){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'required id! ',
                data: null
            })
        }

        let permData = await mdb['Role'].deleteOne({id: deletedUserId});

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'Data Deleted Successfully',
            records: permData
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }

}

module.exports = {
    getRole,
    AddRole,
    deleteRoleHasPerm
}
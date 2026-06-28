const lib = require("../libraries/library")
const AppError = require('../utils/appErrors');
const mdb  = require('../models/index.models');
const _ = require('lodash');


let addPerm = async (req, res, next) => {
    try{
        let {parentPermId, name, key, description, action, type} = req['body'];

        if(!name || !type || !key){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'Parameter Missing !',
                data: null
            })
        }

        let payload = {
            parent_perm_id: parentPermId ?? null,
            name: name,
            description: description ?? '',
            is_active: 1,
            key: key,
            action: action ?? null,
            type: type
        }

        let permData = await mdb['Perms'].create(payload);

        return res.sendResponse({
            resp: 1,
            statusCode: 201,
            actCode: null,
            msg: 'Data Inserted Successfully',
            records: {
                data: permData
            }
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

let getPerm = async (req, res, next) => {
    try{
        let permData = await mdb['Perms'].find();

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'Fetched Data Successfully',
            records: {
                metaData: null,
                data: permData
            }
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

let deletePerm = async (req, res, next) => {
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

        let permData = await mdb['Perms'].deleteOne({id: deletedUserId});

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


let getRoleHasPerm = async (req, res, next) => {
    try{
        let roleHasPermData = await mdb['RoleHasPerm'].find().
        populate('role_id').
        populate('perm_id');

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'Fetched Data Successfully',
            records: roleHasPermData
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

let addRoleHasPerm = async (req, res, next) => {
    try{
        let {roleId, permId} = req['body'];

        if(!roleId || !permId){
            return res.sendResponse({
                resp: 0,
                statusCode: 400,
                actCode: null,
                msg: 'Parameter Missing !',
                data: null
            })
        }

        let payload = {
            perm_id: permId,
            role_id: roleId
        }

        let roleHasPerms = await mdb['RoleHasPerm'].create(payload);

        return res.sendResponse({
            resp: 1,
            statusCode: 201,
            actCode: null,
            msg: 'Data Inserted Successfully',
            records: roleHasPerms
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

        let permData = await mdb['RoleHasPerm'].deleteOne({id: deletedUserId});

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
    getPerm,
    addPerm,
    deletePerm,
    getRoleHasPerm,
    addRoleHasPerm,
    deleteRoleHasPerm
}
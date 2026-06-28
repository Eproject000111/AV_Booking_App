const mdb  = require('../models/index.models');
const lib = require("../libraries/library");
const AppError = require('../utils/appErrors');


const addApiList = async(req, res, next) => {
    try{

        const {name, apiCode, apiUrl, apiCategory, description} = req['body'];

        if(!name || !apiCode || !apiUrl){
            return res.sendResponse({
                resp: 0,
                actCode: null,
                msg: 'Something went wrong! #APL',
                data: null
            })
        }

        let payload = {
            name: name,
            api_code: apiCode,
            url: apiUrl,
            api_category: apiCategory ?? '',
            description: description ?? ''
        }

        const apiListInfo = await mdb['ApiList'].create(payload);

        if(!apiListInfo){
            return res.sendResponse({
                resp: 0,
                actCode: null,
                msg: 'Internal Server error #DU2!',
                records: null
            })
        }


        return res.sendResponse({
            resp: 1,
            actCode: null,
            msg: 'ApiList added successfully!',
            records: apiListInfo
        });

    }
    catch(error){
        console.log(error.stack)
        next(new AppError(error.message));
    }
}

const deleteApiList = async(req, res, next) => {
    try{
        const deleteApiId = req['query']['userId'];

        if(!deleteApiId){
            return res.sendResponse({
                resp: 0,
                actCode: null,
                msg: 'required apiId! ',
                data: null
            })
        }

        const deletedApiInfo = await mdb['User'].deleteOne({id: deleteApiId});

        if(!deletedApiInfo){
            return res.sendResponse({
                resp: 0,
                actCode: null,
                msg: 'Internal Server error #DU2!',
                records: null
            })
        }


        return res.sendResponse({
            resp: 1,
            actCode: null,
            msg: 'ApiInfo deleted successfully!',
            records: deletedApiInfo
        });

    }
    catch(error){
        console.log(error.stack)
        next(new AppError(error.message));
    }
}

module.exports = {
    addApiList,
    deleteApiList
}
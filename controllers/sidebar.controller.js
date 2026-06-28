const lib = require("../libraries/library")
const AppError = require('../utils/appErrors');
const mdb  = require('../models/index.models');
const _ = require('lodash')


const addSidebarTab = async (req, res, next) => {
    const {name, parentId, ancestors, permId, landingUrl, isActive, isDisplaySidebar} = req['body'];
    try{
        if(!name || !permId || !landingUrl){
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
            perm_id: permId,
            landing_url: landingUrl,
            parent_id: parentId ?? null,
            is_active: isActive ?? 0,
            is_display_web_sidebar: isDisplaySidebar ?? null
        }

        if(ancestors && !_.isArray(ancestors)){
            return res.sendResponse({
                resp: 0,
                statusCode: 401,
                actCode: null,
                msg: 'ancestors type invalid!',
                records: null
            })
        }

        payload['ancestors'] = ancestors.length > 0 ? ancestors : [];

        let sidebarData = await mdb['SidebarTabs'].create(payload);

        return res.sendResponse({
            resp: 1,
            statusCode: 201,
            actCode: null,
            msg: 'sidebar Created Successfully!',
            records: [sidebarData]
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }

}

const getSidebarTabs = async(req,res,next) => {
    try{
        const user = req.userSessionData; // from session

        let sideBarData = [];

        if( user['role'] && user['role'] == 'ADMIN'){
            sideBarData = await mdb['SidebarTabs'].find({
                is_active: true
            }).sort({order:1 });
        }
        else{
            // 1. Role permissions
            const rolePerms = await mdb['RoleHasPerm'].find({ role_id: user.role_id });
    
            // 2. User permissions
            const userPerms = await mdb['UserHasPerm'].find({ user_id: user._id });
    
            // 3. Merge
            const permIds = [
                ...rolePerms.map(p => p.perm_id),
                ...userPerms.map(p => p.perm_id)
            ];
    
            const uniquePermIds = [...new Set(permIds)];
    
            // 4. Sidebar fetch
            sideBarData = await mdb['SidebarTabs'].find({
                perm_id: { $in: uniquePermIds },
                is_active: true
            }).sort({order:1 });
        }

        // 5. Build tree
        const sideBarDataTree = buildTree(sideBarData);

        return res.sendResponse({
            resp: 1,
            statusCode: 200,
            actCode: null,
            msg: 'Fetched Data Successfully',
            records: sideBarDataTree
        })

    }
    catch(err){
        console.log(err.stack)
        next(new AppError(err.message));
    }
}

function buildTree(items, parent = null) {
  return items
    .filter(item => String(item.parent_id) === String(parent))
    .map(item => ({
      ...item._doc,
      children: buildTree(items, item._id)
    }));
}

const deleteSidebarTabs = async(req,res,next) => {
     try{
            const deletedId = req['query']['userId'];
    
            if(!deletedId){
                return res.sendResponse({
                    resp: 0,
                    statusCode: 400,
                    actCode: null,
                    msg: 'required Sidebar Id! ',
                    data: null
                })
            }
    
            const sidebarDeletedData = await mdb['SidebarTabs'].deleteOne({id: deletedId});
    
            return res.sendResponse({
                resp: 1,
                statusCode: 200,
                actCode: null,
                msg: 'Sidebar Deleted Successfully!',
                records: sidebarDeletedData
            });
    
        }
        catch(error){
            console.log(error.stack)
            next(new AppError(error.message));
        }
}



module.exports = {
    addSidebarTab,
    getSidebarTabs,
    deleteSidebarTabs
}
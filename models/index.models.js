const schemaList = ()=>{
    let db = {};
    db['User'] = require('./user.model');
    db['Role'] = require('./role.model');
    db['Booking'] = require('./booking.model');
    db['Perms'] = require('./perm.model');
    db['UserHasPerm'] = require('./userHasPerm.model');
    db['RoleHasPerm'] = require('./roleHasPerm.model');
    db['ApiList'] = require('./apiList.model');
    db['SidebarTabs'] = require('./sidebarTab.model');
    db['userHasBooking'] = require('./userHasBooking');

    return db;
}

module.exports = schemaList();
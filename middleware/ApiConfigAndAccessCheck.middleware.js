const mdb  = require('../models/index.models')

module.exports = (apiId) => {
    return async (req, res, next) => {
        try {
            req['apiCode'] = apiId;

            const apiConfig = await verifyApiConfig(req, res);
            if (!apiConfig) return; // response already sent

            if(!req.session.userId){
                return next();
            };

            // console.log(req)

            const user = await mdb['User'].findById(req.session.userId)
            .populate({
                path: "role_id",
                populate: {
                    path: "api_id"
                }
            });

            if(user && user['role_id'] && user['role_id']['name'] == 'ADMIN'){

                return next();
            }

            if(!user){
                return res.status(403).json({ msg: "User not found! #ACM" });
            }

            const permissions = user.role_id.api_id.map(p => p.api_code);

            if (!permissions.includes(apiId)) {
                return res.status(403).json({res:0, msg: "Access denied" });
            }

            next();
        } catch (err) {
            return res.status(500).json({ msg: err.message });
        }
    };
};

const verifyApiConfig = async (req, res) => {

    const apiList = await mdb['ApiList'].findOne({ api_code: req.apiCode });

    // console.log(req)

    const currentRoute = req.baseUrl + req.path; // better than originalUrl

    if (!apiList) {
        res.sendResponse({
            resp: 0,
            msg: 'Configuration not found',
        });
        return null; // ❗ stop execution
    }

    if (!currentRoute.includes(apiList.url)) {
        res.sendResponse({
            resp: 0,
            msg: 'Invalid API route',
        });
        return null;
    }

    return apiList; // ✅ success
};
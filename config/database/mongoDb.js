const mongoose = require("mongoose");

module.exports  = async (config)=>{
    let dbConfig = config.get('dbSettings');
    
    try {
        const conn = await mongoose.connect(dbConfig['mongoConnString']['NAME'], {
            dbName: config.dbSettings['mongoConnString']['DB_NAME_LIST']['AV_TRAVEL_APP'],
        });
        
        let mdbModel = conn.connection.models;
        mdbModel['mdbConnected'] = conn.connection.host
        mdbModel['dbName'] = config.dbSettings['mongoConnString']['DB_NAME_LIST']['AV_TRAVEL_APP']
        mdbModel['connectionString'] = config.dbSettings['mongoConnString']['NAME']
        
        if(process.env.NODE_ENV == 'dev'){
            console.log(`*****************************************SCHEMA ADDED*****************************************`)
            console.log(mdbModel)
        }
        else{
            console.log(`***************************************** \nConnection String: ${config.dbSettings['mongoConnString']['NAME']} \nDB Name: ${config.dbSettings['mongoConnString']['DB_NAME_LIST']['AV_TRAVEL_APP']} \nMongoDB Connected: ${conn.connection.host} \n******************************************`);
        }
    } 
    catch (error) {
        console.log(`****************************************** \n Connection String: ${config.dbSettings['mongoConnString']['NAME']} \n DB Name: ${config.dbSettings['mongoConnString']['DB_NAME_LIST']['AV_TRAVEL_APP']} \n MongoDB connection error: ${error.message} \n ******************************************`);
        process.exit(1);
    }
}

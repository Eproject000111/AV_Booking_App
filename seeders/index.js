/* const userSeeder = require('./user.seeder');
const roleSeeder = require('./role.seeder'); */
import userSeeder from './user.seeder.js';
import roleSeeder from './role.seeder.js';
import userHasPermSeeder from './userHasPerm.seeder.js';
import perm from './perm.seeder.js';
import roleHasPerm from './roleHasPerm.seeder.js';
import sidebarTabs from './sidebarTabs.seeder.js';
import ApiList from './apiList.seeder.js';
import config from 'config';
import dbConfig from '../config/database/mongoDb.js';

const seeders = {
	user: userSeeder,
	role: roleSeeder,
	perm: perm,
	userHasPerm: userHasPermSeeder,
	roleHasPerm: roleHasPerm,
	sidebarTabs: sidebarTabs,
  ApiList: ApiList
};

const seedUp = async (tableName) => {
  
  if (tableName != 'ALL') {
    if (!seeders[tableName]) {
      console.log("❌ Seeder not found");
      return;
    }
    
    console.log("🌱 Seeding UP...");

    await seeders[tableName].up();

    console.log(`✅ ${tableName} seeded Done`);
  }
  else if(tableName == 'ALL'){

    for(let item in seeders){
      console.log("🌱 Seeding UP...");
      seeders[item].up();
      console.log(`✅ ${item} seeded Done`);
    }
  } 
  else {
    // run all
    console.warn(`\n\n---------->⚠️ INFO<------------\nTable Name Not Found With command\nusing this type npm run seed:up user(Table Name)\n\n`);
  }
};

const seedDown = async (tableName) => {
  if (tableName != 'ALL') {
    if (!seeders[tableName]) {
      console.log("❌ Seeder not found");
      return;
    }
    console.log("⚠️ Seeding DOWN...");

    await seeders[tableName].down();

    console.log(`🗑️ ${tableName} removed`);

    console.log("🗑️ Rollback Done");
  } 
  else if(tableName == 'ALL'){

    for(let tbl in seeders){
      seeders[tbl].down();
    }
  } 
  else {
    console.warn(`\n\n---------->⚠️ INFO<------------\nTable Name Not Found With command\nusing this type npm run seed:down user(Table Name)\n\n`);
  }
};

const run = async () => {
	const action = process.argv[2]; // up/down
	const tableName = process.argv[3]; // model name user/role/perm

	await dbConfig(config); // 🔥 MUST

	if (action === 'up') {

		await seedUp(tableName);

	} 
	else if (action === 'down') {

		await seedDown(tableName);

	} 
	else {

		console.log("❌ Use: up or down");

	}

	process.exit();
};

run();

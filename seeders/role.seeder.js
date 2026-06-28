const Role = require('../models/role.model');

const up = async () => {
  const count = await Role.countDocuments();

  if (count === 0) {
    await Role.insertMany([
      {
        name: "ADMIN",
        role_id: "1",
        api_perm: ''
      },
      {
        name: "SUB_ADMIN",
        role_id: "2",
        api_perm: ''
      },
      {
        name: "CUSTOMER",
        role_id: "3",
        api_perm: ''
      }
    ]);
  }
};

const down = async () => {
  await Role.deleteMany({});
};

module.exports = { up, down }
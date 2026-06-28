const Perm = require('../models/perm.model');

const up = async () => {
  const count = await Perm.countDocuments();

  if (count === 0) {
    await Perm.insertMany([
      {
        "parent_perm_id": null,
        "name": "Dashboard",
        "is_active": true,
        "type": "SIDEBAR"
      },
      {
        "parent_perm_id": null,
        "name": "Users",
        "is_active": true,
        "type": "SIDEBAR"
      },
      {
        "parent_perm_id": null,
        "name": "Booking",
        "is_active": true,
        "type": "SIDEBAR"
      },
      {
        "parent_perm_id": null,
        "name": "Setting",
        "is_active": true,
        "type": "SIDEBAR"
      },
      {
        "parent_perm_id": "69d792a9ad3c8f99830b1f2a",
        "name": "Role",
        "is_active": true,
        "type": "SIDEBAR"
      },
      {
        "parent_perm_id": "69d792a9ad3c8f99830b1f2a",
        "name": "Permission",
        "is_active": true,
        "type": "SIDEBAR"
      },
      {
        "parent_perm_id": "69d792a9ad3c8f99830b1f2a",
        "name": "RoleHasPerm",
        "is_active": true,
        "type": "SIDEBAR"
      },
    ]);
  }
};

const down = async () => {
  await Perm.deleteMany({});
};

module.exports = { up, down }
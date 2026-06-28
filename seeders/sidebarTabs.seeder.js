const SidebarTabs = require('../models/sidebarTab.model');

const up = async () => {
  const count = await SidebarTabs.countDocuments();

  if (count === 0) {
    await SidebarTabs.insertMany([
        {
            "name": "Dashboard",
            "parent_id": null,
            "ancestors": [],
            "perm_id": '69d792a9ad3c8f99830b1f27',
            "landing_url": '/',
            "is_active": 1,
            "is_display_web_sidebar": 1
        },
        {
            "name": "Users",
            "parent_id": null,
            "ancestors": [],
            "perm_id": '69d792a9ad3c8f99830b1f28',
            "landing_url": '/user',
            "is_active": 1,
            "is_display_web_sidebar": 1
        },
        {
            "name": "Booking",
            "parent_id": null,
            "ancestors": [],
            "perm_id": '69d792a9ad3c8f99830b1f29',
            "landing_url": '/booking',
            "is_active": 1,
            "is_display_web_sidebar": 1
        },
        {
            "name": "Setting",
            "parent_id": null,
            "ancestors": [],
            "perm_id": '69d792a9ad3c8f99830b1f2a',
            "landing_url": '/setting',
            "is_active": 1,
            "is_display_web_sidebar": 1
        }
    ]);
  }
};

const down = async () => {
  await SidebarTabs.deleteMany({});

};

module.exports = { up, down }
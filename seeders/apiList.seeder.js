const ApiList = require('../models/apiList.model');

const up = async () => {
  const count = await ApiList.countDocuments();

  if (count === 0) {
   await ApiList.insertMany([
        {
        name: "Auth",
        api_code: "1",
        url: "/auth",
        description: "8081147196",
        api_category: 'Auth',
        public_access: 1,
        down_from_dt: '',
        down_to_dt: '',
        },
        {
        name: "UsersApi",
        api_code: "2",
        url: "/user",
        description: "",
        api_category: 'Admin',
        public_access: 1,
        down_from_dt: '',
        down_to_dt: '',
        }
    ]);
  }
};

const down = async () => {
//   await ApiList.deleteMany({});
};

module.exports = { up, down }
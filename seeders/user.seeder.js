const User = require('../models/user.model');

const up = async () => {
  const count = await User.countDocuments();

  if (count === 0) {
    await User.insertMany([
      {
        name: "Ajay Kumar Tripathi",
        otp: "0000",
        mobile_number: "8081147196",
        password: '123456',
        role_id: '69c62b2fd208eff11a4a8960',
        mobileNo_verify: 1,
        mobileNo_verified_at: null,
        deleted_by: null

      },
    ]);
  }
};

const down = async () => {
  await User.deleteMany({
    mobile_number: "8081147196"
  });
};

module.exports = { up, down }
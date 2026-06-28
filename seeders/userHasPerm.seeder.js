const UserHasPerm = require('../models/userHasPerm.model');

const up = async () => {
  const count = await UserHasPerm.countDocuments();

  if (count === 0) {
    await UserHasPerm.insertMany([
      {
        user_id: '',
        perm_id: '',
        public_access: 1
      }
    ]);
  }
};

const down = async () => {
//   await User.deleteMany({});
};

module.exports = { up, down }
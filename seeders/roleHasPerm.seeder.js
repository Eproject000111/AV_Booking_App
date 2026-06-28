const roleHasPerm = require('../models/roleHasPerm.model');

const up = async () => {
  const count = await roleHasPerm.countDocuments();

  if (count === 0) {
    await roleHasPerm.insertMany([
      {
        role_id: '69c62b2fd208eff11a4a8961',
        perm_id: '69d792a9ad3c8f99830b1f27'
      },
      {
        role_id: '69c62b2fd208eff11a4a8961',
        perm_id: '69d792a9ad3c8f99830b1f28'
      },
      {
        role_id: '69c62b2fd208eff11a4a8961',
        perm_id: '69d792a9ad3c8f99830b1f29'
      }
    ]);
  }
};

const down = async () => {
//   await User.deleteMany({});

};

module.exports = { up, down }
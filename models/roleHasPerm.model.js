const mongoose = require("mongoose");

const roleHasPermSchema = new mongoose.Schema({
  role_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'role', // assuming you have Role model
    required: true
  },
  perm_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'perms', // from your previous model
    required: true
  }
}, {
  timestamps: false
});

// Prevent duplicate role-permission mapping
roleHasPermSchema.index({ role_id: 1, perm_id: 1 }, { unique: true });

module.exports = mongoose.model('RoleHasPerm', roleHasPermSchema);
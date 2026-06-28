const mongoose = require('mongoose');

const userHasPermSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId, // or Number (see below)
    ref: 'user',
    required: true
  },
  perm_id: {
    type: mongoose.Schema.Types.ObjectId, // or Number
    ref: 'perms',
    required: true
  },
  allowed_ip: {
    type: String,
    default: '',
  },
  public_access: {
    type: Number, // can also use Boolean if it's 0/1
    default: 0
  }
}, {
  timestamps: false
});

// Index similar to (user_id, perm_id)
userHasPermSchema.index({ user_id: 1, perm_id: 1 });

module.exports = mongoose.model('UserHasPerm', userHasPermSchema);
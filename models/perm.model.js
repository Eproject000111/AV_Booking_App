const mongoose = require('mongoose');

const permsSchema = new mongoose.Schema({
    parent_perm_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "perms",
        default: null
    },
    name: {
        type: String,
        required: true,
        default: '',
        unique: true,
        trim: true
    },
    key: {
        type: String,
        required: true,
        default: '',
        unique: true,
        uppercase: true,
        trim: true
    },
    description: {
        type: String,
        default: '',
        trim: true
    },
    is_active: {
        type: Boolean,
        default: false
    },
    // API / SIDEBAR
    type: {
        type: String,
        enum: ["API", "SIDEBAR", "CONTENT"],
        required: true
    },
    action: {
        type: String,
        enum: [
            "VIEW",
            "CREATE",
            "UPDATE",
            "DELETE"
        ],
        default: null
    }
}, {
  timestamps: false // since your SQL table doesn't have created_at/updated_at
});

// Compound index (id + is_active)
// Note: _id is default in Mongo, so we use it instead of id
permsSchema.index({ _id: 1, is_active: 1 });

module.exports = mongoose.model('perms', permsSchema);
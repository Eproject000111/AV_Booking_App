const mongoose = require('mongoose');

const apiListSchema = new mongoose.Schema({
    name: {
        type: String,
        default: '',
    },
    api_code: {
        type: String,  
        required: true,
        unique: true,
    },
    url: {
        type: String,
        default: ''
    },
    api_category: {
        type: String,
        default: '',
    },
    description: {
        type: String,
        default: '',
    },
    public_access: {
        type: Number,
        enum:[0,1],
        default: 0
    },
    down_from_dt: {
        type: Date,
        default: ''
    },
    down_to_dt: {
        type: Date,
        default: ''
    },
}, {
  timestamps: false // since your SQL table doesn't have created_at/updated_at
});

module.exports = mongoose.model('apilist', apiListSchema);
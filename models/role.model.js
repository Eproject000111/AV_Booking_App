const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const roleSchema = mongoose.Schema({
    name : {
        type: String,
        enum: ['ADMIN', 'SUB_ADMIN', 'CUSTOMER'],
        default: 'ADMIN',
        require: true
    },
    role_id : {
        type: String,
        enum: ['1', '2', '3'],
        default: '',
    },
    api_id: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'apilist',
    }],

},{timestamps: true})

module.exports = mongoose.model('role',roleSchema)
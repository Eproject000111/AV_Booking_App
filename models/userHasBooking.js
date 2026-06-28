const mongoose = require('mongoose');

const userHasBooking = mongoose.Schema({
    user_id: {
       type: mongoose.Schema.Types.ObjectId,
       ref: 'user', // assuming you have User model
       required: true
    },
    booking_id: {
       type: mongoose.Schema.Types.ObjectId,
       ref: 'booking',
       required: true
    },
    date: {
        type: Date,
        default: Date.now()
    },

    address_from : {
        type: String,
        maxlength: 200,
        default: null
    },

    address_to : {
        type: String,
        maxlength: 200,
        default: null
    },
    is_active : {
        type: Number,
        enum: [0, 1],
        default: 0
    },
    is_cancel : {
        type: Number,
        enum: [0, 1],
        default: 0
    },

    cancel_reason : {
        type: String,
        maxlength: 200,
        default: null
    },
    deleted_by: {
        type: String,
        default: null
    }

},{timestamps: true})

module.exports = mongoose.model('userHasBooking',userHasBooking)
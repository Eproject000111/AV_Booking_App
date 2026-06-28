const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
    name : {          // Booking Name means name of booking type
        type: String,
        default: '',
        required: true
    },
    
    description : {
        type: String,
        maxlength: 200,
        default: null
    },

    is_active : {
        type: Number,
        enum: [0, 1],
        default: 0
    },

    deleted_by: {
        type: String,
        default: null
    }

},{timestamps: true})

module.exports = mongoose.model('booking',bookingSchema)
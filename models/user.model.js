const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

const userSchema = mongoose.Schema({
    name : {
        type: String,
        require: true
    },
    role_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "role"
    },
    password : {
        type: String,
        default: null
    },
    decrypted_password : {
        type: String,
        default: null
    },
    is_password_generated : {
        type: Number,
        enum: [0, 1],
        default: 0
    },
    mobile_number: {
        type: Number,
        required: true,
        unique: true,
        minlength: 10,
        maxlength: 10
    },
    mobileNo_verify: {
        type: Number,
        enum: [0, 1],
        default: 0
    },
    mobileNo_verified_at: {
        type: Date,
        default: null
    },
    activeSessionId: {
        type: String,
        default: null
    },
   /*  token: {
        type: String,
        default: null
    }, */
    deleted_by: {
        type: String,
        default: null
    },
    is_deleted: {
        type: Number,
        enum: [0, 1],
        default: 0
    },

    deleted_at: {
        type: Date,
        default: null
    }

},{timestamps: true})


userSchema.methods.genAuthToken = async function() {
    const user = this;
    const token = jwt.sign({ _id: user._id.toString() }, "soyal");
    user.tokens = [{ token }]
    await user.save()
    return token;
};


// userSchema.methods.generateAuthToken = function () {
//     this.token = jwt.sign({ userID: this._id, email: this.email }, TOKEN_KEY, { expiresIn: '10h' })
// }

module.exports = mongoose.model('user',userSchema)
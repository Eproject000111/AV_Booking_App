const mongoose = require("mongoose");

const sidebarTabSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
        default: ""
    },

    parent_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "sidebartab",
        default: null
    },

    ancestors: [
        {
        type: mongoose.Schema.Types.ObjectId,
        ref: "sidebartab"
        }
    ],

    perm_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "perms",
        default: null
    },
    
    order: {
        type: Number,
        default: ""
    },

    landing_url: {
        type: String,
        required: true
    },

    is_active: {
        type: Number,
        default: 0
    },

    is_display_web_sidebar: {
        type: Number,
        default: null
    }
},
{
    timestamps: true // adds createdAt & updatedAt
}
);

module.exports = mongoose.model("sidebartab", sidebarTabSchema);
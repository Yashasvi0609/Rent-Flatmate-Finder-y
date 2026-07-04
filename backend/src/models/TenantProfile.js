const mongoose = require("mongoose");

const tenantProfileSchema = new mongoose.Schema(
{
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        unique:true
    },

    preferredCity:{
        type:String,
        required:true
    },

    preferredArea:{
        type:String,
        default:""
    },

    minBudget:{
        type:Number,
        required:true
    },

    maxBudget:{
        type:Number,
        required:true
    },

    moveInDate:{
        type:Date,
        required:true
    }
},
{
    timestamps:true
}
);

module.exports=mongoose.model("TenantProfile",tenantProfileSchema);
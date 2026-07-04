const TenantProfile=require("../models/TenantProfile");

exports.createTenantProfile=async(req,res)=>{

try{

const{
preferredCity,
preferredArea,
minBudget,
maxBudget,
moveInDate
}=req.body;

const existing=await TenantProfile.findOne({
user:req.user.id
});

if(existing){

return res.status(400).json({
success:false,
message:"Profile already exists"
});

}

const profile=await TenantProfile.create({

user:req.user.id,
preferredCity,
preferredArea,
minBudget,
maxBudget,
moveInDate

});

return res.status(201).json({

success:true,
message:"Tenant Profile Created",
profile

});

}catch(error){

console.log(error);

return res.status(500).json({

success:false,
message:"Server Error"

});

}

};
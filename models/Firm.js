const mongoose=require('mongoose');

const firmSchema=new mongoose.Schema({
    firmName:{
        type: String,
        required:true,
        unique:true
    },
    area:{
        type:String,
        required:true,
    },
    category:{
        trype:String,
        enum:['veg','non-veg']
    },
    region:{
        type:[{
            type:String,
            enum:['south-indian','north-indian','chinese','backery']
        }]  
    },
    offer:{
        type:String
    },
    image:{
        type:String
    },

    // Reference to Vendor model
    vendor:[{
        type:mongoose.Schema.Types.ObjectId, // Reference to Vendor model
        ref:'Vendor'
    }],
    // Reference to Product model
    products:[{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product'
            }]
});

const Firm=mongoose.model('Firm',firmSchema);
module.exports=Firm;
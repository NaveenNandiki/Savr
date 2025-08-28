const Firm =require('../models/Firm');
const Vendor=require('../models/Vendor');
const multer = require('multer');

const storage = multer.diskStorage({
            destination: function (req, file, cb) {
                cb(null, 'uploads/');//Destination folder where the uploaded files will be stored
            },
            filename: function (req, file, cb) {
                cb(null, Date.now() + path.extname(file.originalname)); // Generate Unique filename
            }
        });

        const upload = multer({ storage: storage });

const addFirm = async(req , res)=>{
    try {


    const { firmName, area, category, region, offer} = req.body;

    // Handle image upload
    const image = req.file ? req.file.filename : undefined

    // Find the vendor
    const vendor = await Vendor.findById(req.vendorId);

    if(!vendor)
    {
        res.status(404).json({message:"vendor not found"})
    }
    const firm =new Firm({
        firmName, area, category, region, offer, image, vendor: vendor._id
    })

    const savedFirm = await firm.save();
    vendor.firm.push(savedFirm)
    await vendor.save()

    return res.status(200).json({message:"Firm added successfully"})    

    } catch (error) {
        console.error(error);
        return res.status(500).json({message:"Internal server error"})
    }
}

// Delete a firm by ID
const deleteFirmById = async(req, res) =>{
    try {
        const firmId = req.params.firmId;
        const deletedFirm = await Firm.findByIdAndDelete(firmId);
        if(!deletedFirm)
        {
            return res.status(404).json({error:"Firm not found"})
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({error:"Internal server error"});
    }
}

module.exports = {addFirm : [upload.single('image'),addFirm], deleteFirmById};
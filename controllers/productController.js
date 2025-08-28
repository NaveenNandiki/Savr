
const Product = require('../models/Product');
const multer= require('multer');
const Firm = require('../models/Firm');

const storage = multer.diskStorage({
            destination: function (req, file, cb) {
                cb(null, 'uploads/');//Destination folder where the uploaded files will be stored
            },
            filename: function (req, file, cb) {
                cb(null, Date.now() + path.extname(file.originalname)); // Generate Unique filename
            }
        });

        const upload = multer({ storage: storage });

const addProduct = async(req, res)=>{
    try {
        const { productName, price, category,bestseller, description}=req.body;

        // Handle image upload
        const image = req.file ? req.file.filename:undefined;

        // Find the firm
        const firmId = req.params.firmId;
        const firm =await Firm.findById(firmId);  

        if(!firm){
            return res.status(404).json({message:'Firm not found'});
        }
        const product =new Product({
            productName,price,category, bestseller, description, image,firm:firm._id
        })
        const savedProduct = await product.save();
        
        firm.products.push(savedProduct);
        await firm.save();

        res.status(200).json(savedProduct)
    } catch (error) {
        console.error(error);
        res.status(500).json({message:"Internal server error"});
    }
}

const getProductByFirm =async(req,res)=>{
    try{
        const firmId = req.params.firmId;
        const firm = await Firm.findById(firmId);
        if(!firm){
            return res.status(404).json({error:"No firm found"});   
        }

        // Get the restaurant name
        const restaurant = firm.firmName;
        // Get the products for the restaurant
        const products = await Product.find({firm: firmId});

        // Return the restaurant name along with its products
        res.status(200).json({restaurant, products});

    } catch (error) {
        console.error(error);
        res.status(500).json({error:"Internal server error"});
    }
}

// Delete a product by ID
const deleteProductById = async(req, res) =>{
    try {
        const productId = req.params.productId;
        const deletedProduct = await Product.findByIdAndDelete(productId);
        if(!deletedProduct)
        {
            return res.status(404).json({error:"Product not found"})
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({error:"Internal server error"});
    }
}

module.exports = {addProduct : [upload.single('image'),addProduct], getProductByFirm, deleteProductById};
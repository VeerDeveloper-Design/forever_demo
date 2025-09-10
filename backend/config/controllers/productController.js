import {v2 as cloudinary} from 'cloudinary';
import productModel from '../models/ProductModel.js'

const addProduct = async (req, res) => {
    try {
        const { name, description, price, category, subCategory, sizes, bestseller } = req.body;
        
        // Debug: log the raw request body
        console.log('Raw request body:', req.body);
        console.log('Sizes value:', sizes);
        console.log('Sizes type:', typeof sizes);
        
        const image1 = req.files.image1 && req.files.image1[0];
        const image2 = req.files.image2 && req.files.image2[0];
        const image3 = req.files.image3 && req.files.image3[0];
        const image4 = req.files.image4 && req.files.image4[0];

        const images = [image1, image2, image3, image4].filter((item) => item !== undefined);
        
        if (images.length === 0) {
            return res.json({success: false, message: 'At least one image is required'});
        }

        // Flexible parsing for sizes - handles multiple formats
        let parsedSizes;
        try {
            if (typeof sizes === 'string') {
                // Try JSON parsing first
                try {
                    parsedSizes = JSON.parse(sizes);
                } catch (jsonError) {
                    console.log('JSON parsing failed, trying comma-separated:', jsonError.message);
                    // If JSON fails, try comma-separated values
                    if (sizes.includes(',')) {
                        parsedSizes = sizes.split(',').map(size => size.trim()).filter(size => size.length > 0);
                    } else if (sizes.length > 0) {
                        // Single size value
                        parsedSizes = [sizes.trim()];
                    } else {
                        parsedSizes = [];
                    }
                }
            } else if (Array.isArray(sizes)) {
                parsedSizes = sizes; // Already an array
            } else if (sizes) {
                parsedSizes = [String(sizes)]; // Convert single value to array
            } else {
                parsedSizes = []; // Default empty array
            }
        } catch (error) {
            console.log('Sizes parsing error:', error.message);
            console.log('Sizes value that failed:', sizes);
            return res.json({success: false, message: 'Invalid sizes format. Please provide sizes as JSON array like ["S","M","L"] or comma-separated like "S,M,L"'});
        }

        console.log('Parsed sizes:', parsedSizes);

        // Upload images to Cloudinary
        let imageUrl = await Promise.all(
            images.map(async (item) => {
                try {
                    let result = await cloudinary.uploader.upload(item.path, {
                        resource_type: 'image',
                        folder: 'products'
                    });
                    return result.secure_url;
                } catch (uploadError) {
                    console.log('Upload error for file:', item.path, uploadError);
                    throw uploadError;
                }
            })
        );

        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestseller: bestseller === 'true' ? true : false,
            sizes: parsedSizes,
            image: imageUrl,
            date: Date.now()
        }

        console.log('Final product data:', productData);
        
        const product = new productModel(productData);
        await product.save();

        res.json({success: true, message: 'Product added successfully'});

    } catch (error) {
        console.log('Error in addProduct:', error);
        res.json({ success: false, message: error.message });
    }
}

const listProducts = async (req, res) => {
    try {
        const products = await productModel.find({});
        res.json({success: true, products});
    } catch(error) {
        console.log('Error in addProduct:', error);
        res.json({ success: false, message: error.message });
    }
}

const removeProduct = async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.body.id);
        res.json({success: true, message: 'Product deleted successfully'});
    } catch(error) {
         console.log('Error in addProduct:', error);
        res.json({ success: false, message: error.message });
    }
}

const singleProduct = async (req, res) => {
    try {
        const {productId} = req.body;
        const product = await productModel.findById(productId);
        res.json({success: true, product});
    } catch(error) {
        console.log('Error in addProduct:', error);
        res.json({ success: false, message: error.message });
    }
}

export {addProduct, listProducts, removeProduct, singleProduct};
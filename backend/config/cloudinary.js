import {v2 as cloudinary} from 'cloudinary';

const connectCloudinary = async () => {
    // Debug: Print what we're getting from environment
    console.log('🔍 Environment Variables Debug:');
    console.log('CLOUDINARY_NAME:', process.env.CLOUDINARY_NAME);
    console.log('CLOUDINARY_API_KEY:', process.env.CLOUDINARY_API_KEY);
    console.log('CLOUDINARY_SECRET_KEY:', process.env.CLOUDINARY_SECRET_KEY);
    console.log('---');
    
    // Check if variables are undefined
    if (!process.env.CLOUDINARY_NAME) console.log('❌ CLOUDINARY_NAME is undefined');
    if (!process.env.CLOUDINARY_API_KEY) console.log('❌ CLOUDINARY_API_KEY is undefined');
    if (!process.env.CLOUDINARY_SECRET_KEY) console.log('❌ CLOUDINARY_SECRET_KEY is undefined');

    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_SECRET_KEY
    });
    
    // Debug: Print the final config (without exposing secret)
    console.log('🔧 Cloudinary Config Applied:');
    console.log('cloud_name:', cloudinary.config().cloud_name);
    console.log('api_key:', cloudinary.config().api_key);
    console.log('api_secret:', cloudinary.config().api_secret ? '✅ Set' : '❌ Not set');
    
    // Test connection
    try {
        const result = await cloudinary.api.ping();
        console.log('✅ Cloudinary connection successful!');
        return result;
    } catch (error) {
        console.log('❌ Cloudinary connection failed:', error.message);
        console.log('Full error:', error);
        throw error;
    }
}

export default connectCloudinary;
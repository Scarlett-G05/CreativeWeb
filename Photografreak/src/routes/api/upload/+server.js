
import { json } from '@sveltejs/kit';
import { v2 as cloudinary } from 'cloudinary';
import { env } from '$env/dynamic/private';
import { Buffer } from 'node:buffer';

cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET
});

export async function POST({ request }) {
    try {
        // Get the uploaded photograph
        const formData = await request.formData();
        const file = formData.get('photo');

        if (!file || typeof file === 'string') {
            return json(
                { error: 'No photograph was selected.' },
                { status: 400 }
            );
        }

        // Check file type
        const allowedTypes = [
            'image/jpeg',
            'image/png',
            'image/webp',
            'image/gif'
        ];

        if (!allowedTypes.includes(file.type)) {
            return json(
                { error: 'Please upload a JPG, PNG, WEBP or GIF image.' },
                { status: 400 }
            );
        }

        // Maximum file size: 10MB
        if (file.size > 10 * 1024 * 1024) {
            return json(
                { error: 'Image must be smaller than 10MB.' },
                { status: 400 }
            );
        }

        // Check Cloudinary credentials
        console.log({
         cloudNameExists: !!env.CLOUDINARY_CLOUD_NAME,
         apiKeyExists: !!env.CLOUDINARY_API_KEY,
         apiSecretExists: !!env.CLOUDINARY_API_SECRET
        });
        if (
            !env.CLOUDINARY_CLOUD_NAME ||
            !env.CLOUDINARY_API_KEY ||
            !env.CLOUDINARY_API_SECRET
        ) {
            return json(
                { error: 'Cloudinary is not configured.' },
                { status: 500 }
            );
        }

        // Convert the image into a buffer
        const buffer = Buffer.from(await file.arrayBuffer());

        // Upload to Cloudinary
        const result = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream(
                {
                    folder: 'photografreak',
                    resource_type: 'image'
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            ).end(buffer);
        });

        // Send the image URL back to the frontend
        return json({
            message: 'Photograph uploaded successfully!',
            imageUrl: result.secure_url,
            publicId: result.public_id
        });

    } catch (error) {
        console.error('Cloudinary upload error:', error);

        return json(
            { error: 'Something went wrong while uploading your photograph.' },
            { status: 500 }
        );
    }
}

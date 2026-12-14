import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
    CLOUDINARY_CLOUD_NAME: {},
    CLOUDINARY_API_KEY: {},
    CLOUDINARY_API_SECRET: {}
});
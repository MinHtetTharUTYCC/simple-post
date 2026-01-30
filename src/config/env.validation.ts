import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
    PORT: Joi.number().default(3000),
    JWT_AUTH_SERVICE_HOST: Joi.string().required(),
    JWT_AUTH_SERVICE_PORT: Joi.number().required(),
    TENANT_ID: Joi.string().required(),
});
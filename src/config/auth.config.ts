import { registerAs } from "@nestjs/config";

export default registerAs('auth', () => ({
    host: process.env.JWT_AUTH_SERVICE_HOST,
    port: parseInt(process.env.JWT_AUTH_SERVICE_PORT || '3001', 10),
}));
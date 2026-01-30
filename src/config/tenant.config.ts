import { registerAs } from "@nestjs/config";

export default registerAs('tenant', () => ({
    id: process.env.TENANT_ID,
}));
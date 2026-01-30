import { Injectable, Inject, UnauthorizedException, OnModuleInit } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import * as config from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import tenantConfig from 'src/config/tenant.config';

@Injectable()
export class TenantClient implements OnModuleInit {
    constructor(
        @Inject('JWT_AUTH_SERVICE') private readonly client: ClientProxy,
        @Inject(tenantConfig.KEY) private readonly tenantConfiguration: config.ConfigType<typeof tenantConfig>
    ) { }

    async onModuleInit() {
        try {
            await this.client.connect();
            console.log('Connected to jwt-auth-service');
        } catch (error) {
            console.error('Error while connecting to jwt-auth-service: ', error);
        }
    }

    async send(cmd: string, payload: any) {
        const tenantId = this.tenantConfiguration.id;

        // 1. Send the request with tenantId automatically included
        const response = await firstValueFrom(
            this.client.send({ cmd }, { ...payload, tenantId })
        );

        console.log(`TenantClient received response for cmd "${cmd}":`, response);

        // 2. Centralized Error Handling
        if (!response || response.success === false) {
            // TODO: may be handle different error types here__duplicate-mail,wrong-credentials,token-expired, etc.
            const message = response?.error || 'Microservice error';
            throw new UnauthorizedException(message);
        }

        // 3. Only return the data part
        return response.data;
    }
}
import { Injectable, } from '@nestjs/common';
import { LoginDto } from './dto/login-dto';

import { RegisterDto } from './dto/register-dto';
import { TenantClient } from 'src/common/tenant-client.service';

@Injectable()
export class AuthService {
    constructor(private readonly tenantClient: TenantClient) { }

    async login(dto: LoginDto) {
        // {accessToken, refreshToken, expiresIn}
        return this.tenantClient.send('auth.login', dto);
    }

    async register(dto: RegisterDto) {
        return this.tenantClient.send('auth.register', dto);
    }

    async refresh(refreshToken: string) {
        return this.tenantClient.send('auth.refresh_token', { refreshToken });
    }

}


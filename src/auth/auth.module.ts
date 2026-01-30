import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { TenantClient } from '../common/tenant-client.service';
import { AuthClientModule } from '../common/auth-client.module';

@Module({
  imports: [AuthClientModule],
  controllers: [AuthController],
  providers: [AuthService, TenantClient]
})
export class AuthModule { }

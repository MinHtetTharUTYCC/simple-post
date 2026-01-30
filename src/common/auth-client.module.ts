import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import authConfig from 'src/config/auth.config';
import * as config from '@nestjs/config';

@Global()
@Module({
    imports: [
        ClientsModule.registerAsync([{
            name: 'JWT_AUTH_SERVICE',
            imports: [ConfigModule],
            useFactory: async (authConfiguration: config.ConfigType<typeof authConfig>) => ({
                transport: Transport.TCP,
                options: {
                    host: authConfiguration.host,
                    port: authConfiguration.port,
                },
            }),
            inject: [authConfig.KEY],
        }])
    ],
    exports: [ClientsModule]
})
export class AuthClientModule { }

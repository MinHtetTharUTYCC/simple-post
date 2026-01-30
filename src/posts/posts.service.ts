import { Inject, Injectable } from '@nestjs/common';
import * as config from '@nestjs/config';
import authConfig from 'src/config/auth.config';

@Injectable()
export class PostsService {
    //just demo constructor
    constructor(@Inject(authConfig.KEY) private readonly authConfiguration: config.ConfigType<typeof authConfig>) {
        console.log('Auth Service Config:', this.authConfiguration);
    }
}

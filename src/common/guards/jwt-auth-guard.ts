import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { firstValueFrom } from "rxjs";

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(@Inject('JWT_AUTH_SERVICE') private readonly client: ClientProxy) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const token = request.headers['authorization']?.split(' ')[1];

        if (!token) {
            throw new UnauthorizedException('No token provided');
        }

        try {
            const userData = await firstValueFrom(
                this.client.send('auth.validate_token', { token })
            );
            const { user } = userData; //{success:true,user:...}

            // attach user to request object so controllers can access it
            request.user = user;

        } catch (err) {
            console.error('JWT validation error:', err);
            throw new UnauthorizedException('Invalid token');
        }

        // Implement JWT authentication logic here
        return true; // Placeholder implementation
    }
}
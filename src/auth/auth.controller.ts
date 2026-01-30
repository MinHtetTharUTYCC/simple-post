import { Body, Controller, Post, Req, Res, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login-dto';
import { AuthService } from './auth.service';
import express from 'express';
import { RegisterDto } from './dto/register-dto';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
// const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    async login(@Body() dto: LoginDto, @Res({ passthrough: true }) res: express.Response) {

        const { accessToken, refreshToken } = await this.authService.login(dto);

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: SEVEN_DAYS_MS,
            path: '/',
        });

        return {
            accessToken,
        }
    }

    @Post('register')
    async register(@Body() dto: RegisterDto, @Res({ passthrough: true }) res: express.Response) {

        const responseData = await this.authService.register(dto);

        const { accessToken, refreshToken } = responseData;

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: SEVEN_DAYS_MS,
        });

        return {
            accessToken,
        }
    }

    @Post('refresh')
    async refresh(@Req() req: express.Request, @Res({ passthrough: true }) res: express.Response) {
        const refreshToken = req.cookies['refreshToken'];
        if (!refreshToken) {
            throw new UnauthorizedException('No refresh token provided');
        }

        const responseData = await this.authService.refresh(refreshToken);

        const { accessToken, refreshToken: newRefreshToken } = responseData;

        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: SEVEN_DAYS_MS,
            path: '/',
        });

        return {
            accessToken,
        }
    }

    @Post('logout')
    async logout(@Req() req: express.Request, @Res({ passthrough: true }) res: express.Response) {
        res.clearCookie('refreshToken', { path: '/' });
        return { success: true, message: 'Logged out successfully' };
    }


}

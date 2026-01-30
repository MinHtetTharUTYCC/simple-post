import { Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';
import { CreatePostDto } from './dto/create-post.dto';
import { ReqUser } from 'src/common/decorators/req-user.decorator';
import * as authInterface from 'src/common/interfaces/auth.interface';
import { UpdatePostDto } from './dto/upate-post.dto';

@Controller('posts')
export class PostsController {

    @Get()
    getAllPosts() {
        return { message: 'Posts retrieved successfully' };
    }

    @Get('mine')
    @UseGuards(JwtAuthGuard)
    getMyPosts(@ReqUser() user: authInterface.RequestUser) {
        return { message: 'My Posts retrieved successfully for ' + user.username };
    }

    @Get(':id')
    getPost(@Param('id') id: string) {
        return { message: 'Post retrieved successfully' + id };
    }

    @UseGuards(JwtAuthGuard)
    @Post('')
    createPost(@Body() body: CreatePostDto, @ReqUser() user: authInterface.RequestUser) {
        console.log(body);
        return { message: 'Post created successfully by ' + user.username };
    }

    @UseGuards(JwtAuthGuard)
    @Put(':id')
    editPost(@Param('id') id: string, @Body() body: UpdatePostDto, @ReqUser() user: authInterface.RequestUser) {
        console.log(body);
        return { message: 'Post edited successfully by ' + user.username };
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    deletePost(@Param('id') id: string, @ReqUser() user: authInterface.RequestUser,) {
        console.log(id);
        return { message: 'Post deleted successfully by ' + user.username };
    }


}

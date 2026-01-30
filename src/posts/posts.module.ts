import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsService } from './posts.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth-guard';

@Module({
  imports: [],
  controllers: [PostsController],
  providers: [PostsService, JwtAuthGuard]
})
export class PostsModule { }

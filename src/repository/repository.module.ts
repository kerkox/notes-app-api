import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { NotesRepository } from './notes/notes.repository';
import { TagsRepository } from './tags/tags.repository';

@Module({
  providers: [PrismaService, NotesRepository, TagsRepository],
  exports: [PrismaService, NotesRepository, TagsRepository],
})
export class RepositoryModule {}

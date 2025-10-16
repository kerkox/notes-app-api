import { Module } from '@nestjs/common';
import { NotesService } from './note.service';
import { NotesController } from './notes.controller';
import { RepositoryModule } from '../repository/repository.module';

@Module({
  imports: [RepositoryModule],
  controllers: [NotesController],
  providers: [NotesService],
})
export class NoteModule {}

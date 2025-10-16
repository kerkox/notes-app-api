import { NotesRepository } from '../repository/notes/notes.repository';
import { Injectable } from '@nestjs/common';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { NoteModel } from './entities/note.entity';

@Injectable()
export class NotesService {
  constructor(private notesRepository: NotesRepository) {}

  async create(createNoteDto: CreateNoteDto): Promise<void> {
    return this.notesRepository.create(createNoteDto);
  }

  async findAll(): Promise<NoteModel[]> {
    return (await this.notesRepository.findAll()).map(
      (note) => new NoteModel(note),
    );
  }

  findOne(id: number) {
    return this.notesRepository.findOne(id);
  }

  async update(id: number, updateNoteDto: UpdateNoteDto) {
    this.notesRepository.update(id, updateNoteDto);
  }

  async remove(id: number) {
    return this.notesRepository.remove(id);
  }
}

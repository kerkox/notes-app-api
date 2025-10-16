import { Injectable } from '@nestjs/common';
import { TagsRepository } from '../repository/tags/tags.repository';

@Injectable()
export class TagsService {
  constructor(private readonly tagsRepository: TagsRepository) {}

  create(name: string, userId?: number) {
    return this.tagsRepository.create(name, userId);
  }

  findAll() {
    return this.tagsRepository.findAll();
  }

  getById(id: number) {
    return this.tagsRepository.findOne(id);
  }

  update(id: number, data: any) {
    return this.tagsRepository.update(id, data);
  }

  delete(id: number) {
    return this.tagsRepository.remove(id);
  }
}

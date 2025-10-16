import { Controller, Get, Logger } from '@nestjs/common';
import { TagsService } from './tags.service';

@Controller('tags')
export class TagsController {
  private readonly logger = new Logger(TagsController.name);

  constructor(private readonly tagsService: TagsService) {}

  @Get()
  findAll() {
    this.logger.log('Retrieving all tags');
    return this.tagsService.findAll();
  }
}

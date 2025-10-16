import { ApiProperty } from '@nestjs/swagger';
import { LinkPreview } from '../interrfaces/link-preview.interface';

export class CreateNoteDto {
  @ApiProperty()
  title: string;

  @ApiProperty({ default: '' })
  body: string;

  @ApiProperty()
  tags: string[];

  @ApiProperty()
  userId: number;

  @ApiProperty()
  links: string[];

  @ApiProperty({ type: [Object] }) // Indica que es un arreglo de objetos
  linkPreviews: LinkPreview[];
}

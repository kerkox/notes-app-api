import { LinkPreview } from '../../note/interrfaces/link-preview.interface';

export class NoteModel {
  id?: number;
  title: string;
  body: string;
  tags: string[];
  linkPreviews: LinkPreview[];
  links: string[];
  userId: number;
}

export interface LinkPreview {
  url: string;
  image: string;
  title: string;
}

export interface Tag {
  id: number;
  name: string;
  userId: number;
}

export interface NoteTags {
  tag: Tag;
  id: number;
  noteId: number;
  tagId: number;
}

export class NoteModel {
  id: number;
  title: string;
  body: string;
  tags: Tag[];
  links: string[];
  linkPreviews: LinkPreview[];
  createdAt: Date;
  updatedAt: Date;

  constructor(
    partial: Partial<
      Omit<NoteModel, 'links' | 'tags'> & {
        links: string | string[];
        tags: NoteTags[];
      }
    >,
  ) {
    Object.assign(this, partial);
    if (typeof partial.links === 'string') {
      this.links = JSON.parse(partial?.links) || [];
    } else {
      this.links = partial?.links || [];
    }
    this.tags = partial?.tags.map((noteTag) => noteTag.tag) || [];
  }
}

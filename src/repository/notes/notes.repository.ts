import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { NoteModel } from './note.model';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
import { Prisma } from '@prisma/client';

@Injectable()
export class NotesRepository {
  constructor(private prisma: PrismaService) {}

  async create(note: NoteModel) {
    const data: Prisma.NoteCreateInput = {
      title: note.title,
      body: note.body,
      links: JSON.stringify(note.links),
      tags: {
        create: note.tags.map((tag) => ({
          tag: {
            connectOrCreate: {
              where: { name: tag.toLowerCase() }, // Busca el tag por su nombre
              create: {
                name: tag.toLowerCase(),
                userId: note.userId,
              },
            },
          },
        })),
      },
      linkPreviews: {
        create: note.linkPreviews.map((linkPreview) => ({
          title: linkPreview.title,
          image: linkPreview.image,
          url: linkPreview.url,
        })),
      },
    };

    if (note.userId) {
      data['user'] = {
        connect: {
          id: note.userId,
        },
      };
    }
    try {
      const response = await this.prisma.note.create({
        data,
        include: {
          tags: { include: { tag: true } },
          linkPreviews: true,
        },
      });
      console.log('reponse', response);
    } catch (error) {
      console.log(error);
    } finally {
      console.log('Note created');
    }
  }

  async findAll() {
    return this.prisma.note.findMany({
      include: {
        tags: { include: { tag: true } },
        linkPreviews: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.note.findUnique({
      where: {
        id,
      },
    });
  }

  async update(id: number, note: Partial<NoteModel>) {
    this.prisma.note.update({
      where: {
        id,
      },
      data: {
        title: note.title,
        body: note.body,
      },
    });
  }

  async remove(id: number) {
    try {
      const result = await this.prisma.note.delete({
        where: {
          id,
        },
      });
      return result;
    } catch (error: any) {
      console.log('Error Prisma Client', error);
      if (error instanceof PrismaClientKnownRequestError) {
        console.log('Error code', error.code);
        console.log('Error meta', error.meta);
      }
    }
  }
}

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TagsRepository {
  constructor(private readonly prisma: PrismaService) {}

  // Crear un nuevo tag
  async create(name: string, userId?: number) {
    return this.prisma.tag.create({
      data: {
        name,
        user: userId ? { connect: { id: userId } } : undefined,
      },
    });
  }

  // Obtener todos los tags
  async findAll() {
    return this.prisma.tag.findMany();
  }

  // Obtener un tag por ID
  async findOne(id: number) {
    return this.prisma.tag.findUnique({
      where: { id },
    });
  }

  // Actualizar un tag por ID
  async update(id: number, data: Prisma.TagUpdateInput) {
    return this.prisma.tag.update({
      where: { id },
      data,
    });
  }

  // Eliminar un tag por ID
  async remove(id: number) {
    return this.prisma.tag.delete({
      where: { id },
    });
  }
}

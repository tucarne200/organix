import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const productos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/productos' }),
  schema: z.object({
    title: z.string(),
    categoria: z.string(),
    precio: z.number(),
    imagen: z.string().default('/images/placeholder.svg'),
    descripcion_corta: z.string(),
    tags: z.array(z.string()).default([]),
    ingredientes: z.string().optional(),
    modo_uso: z.string().optional(),
    destacado: z.boolean().default(false),
    nuevo: z.boolean().default(false),
    orden: z.number().default(0),
  }),
});

export const collections = { productos };

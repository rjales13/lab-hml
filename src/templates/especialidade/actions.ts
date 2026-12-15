'use server';

import { prisma } from '@/lib/prisma';
import {
  especialidadeFormSchema,
  tEspecialidadeFormData,
} from './form/form-schema';
import { revalidatePath } from 'next/cache';
import { getTranslations } from 'next-intl/server';

const PATH = 'especialidade';
const dataPrisma = prisma.especialidade;

export async function saveEspecialidade(data: tEspecialidadeFormData) {
  try {
    const { id, ...dataWithoutId } = data;
    const parsedData = especialidadeFormSchema.parse(dataWithoutId);

    if (id) {
      await dataPrisma.update({
        where: { id },
        data: { ...parsedData },
      });
    } else {
      await dataPrisma.create({
        data: parsedData,
      });
    }
    revalidatePath(`/${PATH}`);
  } catch (error) {
    console.error(`Error creating ${PATH}:`, error);
    const tErrors = await getTranslations('errors');
    return { error: `${tErrors('errorCreating')} ${PATH}` };
  }
}

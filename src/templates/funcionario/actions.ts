'use server';

import { prisma } from '@/lib/prisma';
import {
  funcionarioFormSchema,
  tFuncionarioFormData,
} from './form/form-schema';
import { revalidatePath } from 'next/cache';
import { getTranslations } from 'next-intl/server';

const PATH = 'funcionario';
const dataPrisma = prisma.funcionario;

export async function saveFuncionario(data: tFuncionarioFormData) {
  try {
    const { id, ...dataWithoutId } = data;
    const parsedData = funcionarioFormSchema.parse(dataWithoutId);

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

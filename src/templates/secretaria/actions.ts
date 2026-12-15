'use server';

import { prisma } from '@/lib/prisma';
import { secretariaFormSchema, tSecretariaFormData } from './form/form-schema';
import { revalidatePath } from 'next/cache';
import { getTranslations } from 'next-intl/server';

const PATH = 'secretaria';
const dataPrisma = prisma.secretaria;

export async function saveSecretaria(data: tSecretariaFormData) {
  try {
    const { id, ...dataWithoutId } = data;
    const parsedData = secretariaFormSchema.parse(dataWithoutId);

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

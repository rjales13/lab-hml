'use server';

import { prisma } from '@/lib/prisma';
import { dentistaFormSchema, tDentistaFormData } from './form/form-schema';
import { revalidatePath } from 'next/cache';
import { getTranslations } from 'next-intl/server';

const PATH = 'dentista';
const dataPrisma = prisma.dentista;

export async function saveDentista(data: tDentistaFormData) {
  try {
    const { id, ...dataWithoutId } = data;
    const parsedData = dentistaFormSchema.parse(dataWithoutId);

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

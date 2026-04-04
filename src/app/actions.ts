'use server';

import { z } from 'zod';
import { firestore } from '../firebase'; // Assuming you have a firebase config file

const schema = z.object({
  name: z.string().min(1),
  age: z.number().int().min(0),
  ministry: z.string().min(1),
});

export async function createCheckIn(prevState: unknown, formData: FormData) {
  const validatedFields = schema.safeParse({
    name: formData.get('name'),
    age: Number(formData.get('age')),
    ministry: formData.get('ministry'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await firestore.collection('check-ins').add({
      name: validatedFields.data.name,
      age: validatedFields.data.age,
      ministry: validatedFields.data.ministry,
      timestamp: new Date(),
    });
    return { message: 'Successfully checked in!' };
  } catch (error) {
    console.error(error);
    return { message: 'Failed to check in.' };
  }
}

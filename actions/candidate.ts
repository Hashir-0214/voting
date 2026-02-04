'use server'

import db from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function createCandidate(prevState: any, formData: FormData) {
    const name = formData.get('name') as string;
    const party = formData.get('party') as string;

    if (!name) {
        return { error: 'Candidate Name is required' };
    }

    try {
        await db.candidate.create({
            data: {
                name,
                party: party || null,
            },
        });

        revalidatePath('/admin/candidates');
        return { success: 'Candidate added successfully' };
    } catch (error) {
        return { error: 'Failed to create candidate' };
    }
}

export async function deleteCandidate(formData: FormData) {
    const id = formData.get('id') as string;
    if (!id) return;

    try {
        await db.candidate.delete({ where: { id } });
        revalidatePath('/admin/candidates');
    } catch (error) {
        console.error('Delete failed:', error);
    }
}

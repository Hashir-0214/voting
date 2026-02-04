'use server'

import db from '@/lib/db';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';

export async function createVoter(prevState: any, formData: FormData) {
    const voterId = formData.get('voterId') as string;
    const password = formData.get('password') as string;
    const name = formData.get('name') as string;

    if (!voterId || !password) {
        return { error: 'Voter ID and Code are required' };
    }

    try {
        const existing = await db.voter.findUnique({ where: { voterId } });
        if (existing) {
            return { error: 'Voter ID already exists' };
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await db.voter.create({
            data: {
                voterId,
                password: hashedPassword,
                name: name || null,
            },
        });

        revalidatePath('/admin/voters');
        return { success: 'Voter added successfully' };
    } catch (error) {
        return { error: 'Failed to create voter' };
    }
}

export async function deleteVoter(formData: FormData) {
    const id = formData.get('id') as string;
    if (!id) return;

    try {
        await db.voter.delete({ where: { id } });
        revalidatePath('/admin/voters');
    } catch (error) {
        console.error('Delete failed:', error);
    }
}

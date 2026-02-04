'use server'

import db from '@/lib/db';
import { createSession, deleteSession } from '@/lib/auth';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';

export async function loginAdmin(prevState: any, formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;

    if (!username || !password) {
        return { error: 'Please enter all fields' };
    }

    const admin = await db.admin.findUnique({
        where: { username },
    });

    if (!admin) {
        return { error: 'Invalid credentials' };
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
        return { error: 'Invalid credentials' };
    }

    await createSession({ userId: admin.id, role: 'ADMIN' });
    redirect('/admin/dashboard');
}

export async function loginVoter(prevState: any, formData: FormData) {
    const voterId = formData.get('voterId') as string;
    const password = formData.get('password') as string;

    if (!voterId || !password) {
        return { error: 'Please enter all fields' };
    }

    const voter = await db.voter.findUnique({
        where: { voterId },
    });

    if (!voter) {
        return { error: 'Invalid credentials' };
    }

    const isMatch = await bcrypt.compare(password, voter.password);
    if (!isMatch) {
        return { error: 'Invalid credentials' };
    }

    if (voter.hasVoted) {
        // Optional: Allow login but redirect to results or "already voted" page
        // For now we allow login, the vote page will check status
    }

    await createSession({ userId: voter.id, voterId: voter.voterId, role: 'VOTER' });
    redirect('/vote');
}

export async function logout() {
    await deleteSession();
    redirect('/');
}

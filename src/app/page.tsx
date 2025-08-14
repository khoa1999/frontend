// This file is used to redirect users based on their authentication status.
// app/page.tsx
// app/page.tsx
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export default function Page() {
  const { userId } = auth();      // secure, provider-agnostic
  redirect(userId ? '/dashboard' : '/auth/login');
}

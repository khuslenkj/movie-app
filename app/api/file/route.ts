import { get } from '@vercel/blob';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // TODO: authenticate the user here

  const path = new URL(request.url).searchParams.get('path');
  if (!path) return NextResponse.json({ error: 'missing path' }, { status: 400 });

  // Safety: only allow paths you actually generate, no traversal
  if (path.includes('..') || !path.startsWith('seats/')) {
    return NextResponse.json({ error: 'invalid path' }, { status: 400 });
  }

  const file = await get(path, { access: 'private' });
  if (!file) return NextResponse.json({ error: 'not found' }, { status: 404 });

  return new NextResponse(file.stream, {
    headers: {
      'Content-Type': file.blob.contentType ?? 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
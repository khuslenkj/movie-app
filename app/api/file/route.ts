import { get } from '@vercel/blob';
import { NextResponse } from 'next/server';


export async function GET(request: Request) {
  const ALLOWED_PREFIXES = ['seats/', 'tickets/'];

  const path = new URL(request.url).searchParams.get('path');
  if (!path) return NextResponse.json({ error: 'missing path' }, { status: 400 });

  if (path.includes('..') || !ALLOWED_PREFIXES.some((p) => path.startsWith(p))) {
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


// export async function GET(request: Request) {

//   const path = new URL(request.url).searchParams.get('path');
//   if (!path) return NextResponse.json({ error: 'missing path' }, { status: 400 });

//   if (path.includes('..') || !path.startsWith('seats/')) {
//     return NextResponse.json({ error: 'invalid path' }, { status: 400 });
//   }

//   const file = await get(path, { access: 'private' });
//   if (!file) return NextResponse.json({ error: 'not found' }, { status: 404 });

//   return new NextResponse(file.stream, {
//     headers: {
//       'Content-Type': file.blob.contentType ?? 'application/octet-stream',
//       'X-Content-Type-Options': 'nosniff',
//     },
//   });
// }

// export async function GETTICKET(request:Request) {
  
//   const path = new URL(request.url).searchParams.get('path')
//   if (!path) return NextResponse.json({error: 'missing path'}, {status:400})

//   if (path.includes('..') || !path.startsWith('tickets/')) {
//     return NextResponse.json({ error: 'invalid path' }, { status: 400 })
//   }

//   const file = await get(path, {access: 'private'})
//   if (!file) return NextResponse.json({ error: 'not found' }, { status: 404 })

//   return new NextResponse(file.stream, {
//     headers: {
//       'Content-Type': file.blob.contentType ?? 'application/octet-stream',
//       'X-Content-Type-Options': 'nosniff'
//     }
//   })
// }

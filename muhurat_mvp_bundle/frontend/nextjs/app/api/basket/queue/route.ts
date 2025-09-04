import { NextResponse } from 'next/server';

export async function POST(){
  const id = 'basket_demo_' + Math.random().toString(36).slice(2,8);
  const muhurat = process.env.MUHURAT_ISO || '2025-10-20T18:00:00+05:30';
  return NextResponse.json({ basket_id: id, status: 'queued', muhurat });
}

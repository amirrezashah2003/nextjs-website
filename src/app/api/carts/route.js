import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ error: 'این مسیر عمومی در دسترس نیست.' }, { status: 405 });
}

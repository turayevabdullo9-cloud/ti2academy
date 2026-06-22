import { NextResponse, NextRequest } from 'next/server';
import path from 'path';
import fs from 'fs';

const DB_PATH = path.join(process.cwd(), 'db.json');

export async function POST(req: NextRequest) {
  try {
    const newState = await req.json();
    if (!newState || typeof newState !== 'object') {
      return NextResponse.json({ error: 'Invalid state payload' }, { status: 400 });
    }
    fs.writeFileSync(DB_PATH, JSON.stringify(newState, null, 2), 'utf-8');
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

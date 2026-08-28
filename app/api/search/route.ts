import { NextResponse } from 'next/server';
import { races } from '../../../lib/wiki';
export async function GET(){return NextResponse.json(races.map(r=>({name:r.name,slug:r.slug,type:'rasa'})));}

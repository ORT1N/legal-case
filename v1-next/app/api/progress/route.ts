import {handle} from '../../../lib/test-backend.mjs';
export const dynamic='force-dynamic';
export async function GET(request:Request){return handle(request,process.env)}
export async function POST(request:Request){return handle(request,process.env)}

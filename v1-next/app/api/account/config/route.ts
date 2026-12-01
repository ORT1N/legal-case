import {config} from '../../../../lib/test-backend.mjs';

export const dynamic = 'force-dynamic';

export function GET() {
  const backend = config(process.env);
  return Response.json(backend, {
    status: backend ? 200 : 503,
    headers: {'Cache-Control': 'no-store'},
  });
}

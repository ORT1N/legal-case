import {readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';

const TEXT_FILE = /\.(?:html|js|json|css|txt|map)$/i;
const SERVICE_ROLE_JWT = /\beyJ[A-Za-z0-9_-]{12,}\.[A-Za-z0-9_-]{12,}\.[A-Za-z0-9_-]{8,}\b/g;

export function verifyNoPrivilegedKeys(directory) {
  const files = [];
  const visit = current => {
    for (const entry of readdirSync(current, {withFileTypes: true})) {
      const target = path.join(current, entry.name);
      if (entry.isDirectory()) visit(target);
      else if (TEXT_FILE.test(entry.name)) files.push(target);
    }
  };
  visit(directory);

  for (const file of files) {
    const source = readFileSync(file, 'utf8');
    if (/\bsb_secret_[A-Za-z0-9_-]{20,}\b/.test(source)) {
      throw new Error(`A privileged Supabase key was found in the static export: ${path.relative(directory, file)}`);
    }
    for (const match of source.matchAll(SERVICE_ROLE_JWT)) {
      let payload;
      try {
        payload = JSON.parse(Buffer.from(match[0].split('.')[1], 'base64url').toString('utf8'));
      } catch {
        continue;
      }
      if (payload?.role === 'service_role') {
        throw new Error(`A privileged Supabase key was found in the static export: ${path.relative(directory, file)}`);
      }
    }
  }
}

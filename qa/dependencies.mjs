import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
// Prefer packages installed in the repository. Shared QA tools are an optional fallback.
const project = createRequire(new URL('../index.html', import.meta.url));
const shared = createRequire(import.meta.url);
export function resolveDependency(name) {
  try {
    return project.resolve(name);
  } catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    return shared.resolve(name);
  }
}
export const dependency = name => import(pathToFileURL(resolveDependency(name)));

import { readFileSync } from 'fs';
import path from 'path';
import { parse } from 'yaml';

const openApiDocFilePath = path.resolve(__dirname, 'openapi.yaml');

const openApiDocFile = readFileSync(openApiDocFilePath, 'utf8');

export default parse(openApiDocFile);

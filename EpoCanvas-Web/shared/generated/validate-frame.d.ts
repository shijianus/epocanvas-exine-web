import type { Frame } from './protocol';
declare function validate(data: unknown): data is Frame;
declare namespace validate { let errors: ReadonlyArray<{ instancePath: string; keyword: string; params: Record<string, unknown>; message?: string }> | null; }
export default validate;

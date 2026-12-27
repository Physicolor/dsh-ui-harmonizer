/** Limited Node API surface for the host entry. Browser code uses DOM types. */
declare module 'node:url' {
  export function fileURLToPath(url: URL): string
}
declare module 'node:fs/promises' {
  export function readFile(file: URL, options: { encoding: 'utf8', signal?: AbortSignal }): Promise<string>
}

const DEFAULT_SIGN_PATH = '/api/sign';

export class SignPdfError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'SignPdfError';
    this.status = status;
  }
}

export type SignPdfOptions = {
  signal?: AbortSignal;
  path?: string;
};

export async function signPdf(
  file: File,
  options?: SignPdfOptions,
): Promise<Blob> {
  const path = options?.path ?? DEFAULT_SIGN_PATH;
  const body = new FormData();
  body.append('pdf', file, file.name);

  let res: Response;
  try {
    res = await fetch(path, {
      method: 'POST',
      body,
      signal: options?.signal,
    });
  } catch (e) {
    const message =
      e instanceof Error ? e.message : 'Network request failed';
    throw new SignPdfError(message);
  }

  if (!res.ok) {
    const ct = res.headers.get('content-type') ?? '';
    let msg = `Request failed (${res.status})`;
    if (ct.includes('application/json')) {
      try {
        const data = (await res.json()) as { error?: string };
        if (data.error) msg = data.error;
      } catch {
        /* ignore */
      }
    }
    throw new SignPdfError(msg, res.status);
  }

  const blob = await res.blob();
  if (blob.size === 0) {
    throw new SignPdfError('Empty response from server');
  }

  return blob;
}

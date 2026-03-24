import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { signPdf } from './signPdf';

describe('signPdf', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns blob on success', async () => {
    const pdfBytes = new Uint8Array([0x25, 0x50, 0x44, 0x46]);
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    vi.mocked(fetch).mockResolvedValue(
      new Response(blob, {
        status: 200,
        headers: { 'Content-Type': 'application/pdf' },
      }),
    );

    const file = new File([pdfBytes], 'doc.pdf', { type: 'application/pdf' });
    const out = await signPdf(file, { path: '/api/sign' });
    expect(out.size).toBeGreaterThan(0);
    expect(fetch).toHaveBeenCalledWith(
      '/api/sign',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('throws SignPdfError with server message from JSON body', async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ error: 'Only PDF' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const file = new File([new Uint8Array([1])], 'x.pdf', {
      type: 'application/pdf',
    });

    await expect(signPdf(file)).rejects.toMatchObject({
      name: 'SignPdfError',
      message: 'Only PDF',
      status: 400,
    });
  });

  it('throws SignPdfError with status text when JSON body is invalid', async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response('not json', {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const file = new File([new Uint8Array([1])], 'x.pdf', {
      type: 'application/pdf',
    });

    await expect(signPdf(file)).rejects.toMatchObject({
      name: 'SignPdfError',
      message: 'Request failed (502)',
      status: 502,
    });
  });

  it('throws SignPdfError on empty body', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Headers({ 'Content-Type': 'application/pdf' }),
      blob: async () => new Blob([]),
    } as Response);

    const file = new File([new Uint8Array([1])], 'x.pdf', {
      type: 'application/pdf',
    });

    await expect(signPdf(file)).rejects.toMatchObject({
      name: 'SignPdfError',
      message: 'Empty response from server',
    });
  });

  it('wraps network failures in SignPdfError', async () => {
    vi.mocked(fetch).mockRejectedValue(new Error('offline'));

    const file = new File([new Uint8Array([1])], 'x.pdf', {
      type: 'application/pdf',
    });

    await expect(signPdf(file)).rejects.toMatchObject({
      name: 'SignPdfError',
      message: 'offline',
    });
  });
});

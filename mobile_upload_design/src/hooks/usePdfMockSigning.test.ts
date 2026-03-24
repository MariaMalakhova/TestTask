import { renderHook, act, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { usePdfMockSigning } from './usePdfMockSigning';

describe('usePdfMockSigning', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('completes sign and exposes signedUrl', async () => {
    const pdfBytes = new Uint8Array([0x25, 0x50, 0x44, 0x46]);
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    vi.mocked(fetch).mockResolvedValue(
      new Response(blob, {
        status: 200,
        headers: { 'Content-Type': 'application/pdf' },
      }),
    );

    const { result } = renderHook(() => usePdfMockSigning());
    const file = new File([pdfBytes], 'doc.pdf', { type: 'application/pdf' });

    act(() => {
      result.current.pickFile(file);
    });

    await act(async () => {
      await result.current.sign();
    });

    await waitFor(() => {
      expect(result.current.signedUrl).toBeTruthy();
      expect(result.current.phase).toBe('done');
    });
  });

  it('sets error from JSON body on failed response', async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ error: 'Only PDF' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const { result } = renderHook(() => usePdfMockSigning());
    const file = new File([new Uint8Array([1])], 'doc.pdf', {
      type: 'application/pdf',
    });

    act(() => {
      result.current.pickFile(file);
    });

    await act(async () => {
      await result.current.sign();
    });

    await waitFor(() => {
      expect(result.current.error).toBe('Only PDF');
      expect(result.current.phase).toBe('idle');
    });
  });

  it('reset clears file via pickFile', () => {
    const { result } = renderHook(() => usePdfMockSigning());
    act(() => {
      result.current.pickFile(
        new File([new Uint8Array([1])], 'a.pdf', { type: 'application/pdf' }),
      );
    });
    expect(result.current.file).not.toBeNull();
    act(() => {
      result.current.reset();
    });
    expect(result.current.file).toBeNull();
  });
});

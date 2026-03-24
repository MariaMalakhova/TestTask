import { useCallback, useRef, useState } from 'react';
import { SignPdfError, signPdf } from '../api/signPdf';

export type SignPhase = 'idle' | 'uploading' | 'done';

export function usePdfMockSigning() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [phase, setPhase] = useState<SignPhase>('idle');
  const [error, setError] = useState<string | null>(null);

  const setSignedFromBlob = useCallback((blob: Blob) => {
    setSignedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(blob);
    });
  }, []);

  const pickFile = useCallback((next: File | null) => {
    setError(null);
    setFile(next);
    setPhase('idle');
    setSignedUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  }, []);

  const sign = useCallback(async () => {
    if (!file) return;
    setError(null);
    setPhase('uploading');

    try {
      const blob = await signPdf(file);
      setSignedFromBlob(blob);
      setPhase('done');
    } catch (e) {
      setPhase('idle');
      if (e instanceof SignPdfError) {
        setError(e.message);
      } else {
        setError(e instanceof Error ? e.message : 'Something went wrong');
      }
    }
  }, [file, setSignedFromBlob]);

  const reset = useCallback(() => {
    pickFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [pickFile]);

  return {
    file,
    signedUrl,
    phase,
    error,
    fileInputRef,
    pickFile,
    sign,
    reset,
  };
}

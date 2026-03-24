import { useCallback } from 'react';
import { PdfUploadSection } from './components/PdfUploadSection';
import { SignedPdfViewer } from './components/SignedPdfViewer';
import { usePdfMockSigning } from './hooks/usePdfMockSigning';
import styles from './App.module.css';

export default function App() {
  const { file, signedUrl, phase, error, fileInputRef, pickFile, sign, reset } =
    usePdfMockSigning();

  const uploadAnotherPdf = useCallback(() => {
    reset();
    fileInputRef.current?.click();
  }, [reset, fileInputRef]);

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <h1 className={styles.title}>PDF upload &amp; mock sign</h1>
        <p className={styles.lede}>
          Upload a PDF, send it to the mock signing service, then view the
          signed file in your browser.
        </p>
      </header>

      <PdfUploadSection
        inputRef={fileInputRef}
        file={file}
        phase={phase}
        error={error}
        onFileChange={pickFile}
        onSign={() => void sign()}
      />

      {signedUrl ? (
        <SignedPdfViewer signedUrl={signedUrl} onReset={uploadAnotherPdf} />
      ) : null}

      <footer className={styles.footer}>
        <p>
          Mock API: POST <code>/api/sign</code> (multipart field{' '}
          <code>pdf</code>).
        </p>
      </footer>
    </div>
  );
}

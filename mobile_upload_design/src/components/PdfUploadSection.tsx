import { useId, type RefObject } from 'react';
import type { SignPhase } from '../hooks/usePdfMockSigning';
import btn from '../styles/buttons.module.css';
import panel from '../styles/panel.module.css';
import styles from './PdfUploadSection.module.css';

type Props = {
  inputRef: RefObject<HTMLInputElement | null>
  file: File | null
  phase: SignPhase
  error: string | null
  onFileChange: (file: File | null) => void
  onSign: () => void
};

export function PdfUploadSection({
  inputRef,
  file,
  phase,
  error,
  onFileChange,
  onSign,
}: Props) {
  const inputId = useId();

  return (
    <section
      id="pdf-upload-section"
      className={panel.panel}
      aria-labelledby="upload-heading"
    >
      <h2 id="upload-heading" className={panel.title}>
        1. Upload
      </h2>
      <input
        ref={inputRef}
        id={inputId}
        className={styles.visuallyHidden}
        type="file"
        accept="application/pdf,.pdf"
        onChange={(e) => {
          const next = e.target.files?.[0];
          if (!next) return;
          onFileChange(next);
        }}
      />
      <div className={styles.row}>
        <label
          className={`${btn.btn} ${btn.secondary}`}
          htmlFor={inputId}
        >
          Choose PDF
        </label>
        <span className={styles.fileName} aria-live="polite">
          {file ? file.name : 'No file selected'}
        </span>
      </div>
      <button
        type="button"
        className={`${btn.btn} ${btn.primary}`}
        disabled={!file || phase === 'uploading'}
        aria-busy={phase === 'uploading'}
        onClick={onSign}
      >
        {phase === 'uploading' ? 'Signing…' : 'Send for signing'}
      </button>
      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </section>
  );
}

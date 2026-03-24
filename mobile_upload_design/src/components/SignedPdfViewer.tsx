import btn from '../styles/buttons.module.css';
import panel from '../styles/panel.module.css';
import styles from './SignedPdfViewer.module.css';

type Props = {
  signedUrl: string
  onReset: () => void
};

export function SignedPdfViewer({ signedUrl, onReset }: Props) {
  return (
    <section
      className={`${panel.panel} ${panel.viewer}`}
      aria-labelledby="viewer-heading"
    >
      <div className={panel.viewerHead}>
        <h2
          id="viewer-heading"
          className={`${panel.title} ${panel.viewerTitle}`}
        >
          2. Signed PDF
        </h2>
        <a
          className={`${btn.btn} ${btn.ghost}`}
          href={signedUrl}
          download="signed-mock.pdf"
        >
          Download
        </a>
      </div>

      <div
        className={styles.frameWrap}
        onContextMenu={(e) => e.preventDefault()}
      >
        <iframe
          title="Signed PDF preview"
          className={styles.frame}
          src={signedUrl}
        />
      </div>
      <button
        type="button"
        className={`${btn.btn} ${btn.secondary}`}
        onClick={onReset}
      >
        Upload another PDF
      </button>
    </section>
  );
}

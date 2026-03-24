import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SignedPdfViewer } from './SignedPdfViewer';

describe('SignedPdfViewer', () => {
  it('renders iframe for signed PDF', () => {
    const url = URL.createObjectURL(
      new Blob(['%PDF'], { type: 'application/pdf' }),
    );
    const onReset = vi.fn();
    render(<SignedPdfViewer signedUrl={url} onReset={onReset} />);
    expect(screen.getByTitle(/signed pdf preview/i)).toBeInTheDocument();
    URL.revokeObjectURL(url);
  });
});

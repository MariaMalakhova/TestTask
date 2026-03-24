import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PdfUploadSection } from './PdfUploadSection';

describe('PdfUploadSection', () => {
  it('disables Send for signing until a file is chosen', () => {
    const inputRef = createRef<HTMLInputElement>();
    render(
      <PdfUploadSection
        inputRef={inputRef}
        file={null}
        phase="idle"
        error={null}
        onFileChange={() => {}}
        onSign={() => {}}
      />,
    );
    expect(
      screen.getByRole('button', { name: /send for signing/i }),
    ).toBeDisabled();
  });

  it('enables Send for signing when file is set', () => {
    const inputRef = createRef<HTMLInputElement>();
    const file = new File([new Uint8Array([1])], 'a.pdf', {
      type: 'application/pdf',
    });
    render(
      <PdfUploadSection
        inputRef={inputRef}
        file={file}
        phase="idle"
        error={null}
        onFileChange={() => {}}
        onSign={() => {}}
      />,
    );
    expect(
      screen.getByRole('button', { name: /send for signing/i }),
    ).toBeEnabled();
  });
});

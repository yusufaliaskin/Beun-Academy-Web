import { useEffect, useState } from 'react';
import { LegalDocumentView } from '../components/sections/LegalDocumentView';
import { contentRepository } from '../lib/content';
import type { LegalDocument } from '../types';

export function TermsPage() {
  const [doc, setDoc] = useState<LegalDocument | null>(null);

  useEffect(() => {
    let active = true;
    void contentRepository.getLegalDocument('terms').then((data) => {
      if (active) setDoc(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <LegalDocumentView
      document={doc}
      fallbackTitle="Kullanım Koşulları"
      fallbackDescription="BEÜN Academy platformu ve uygulamasının kullanım koşullarına ilişkin taslak metin."
      path="/kullanim-kosullari"
    />
  );
}

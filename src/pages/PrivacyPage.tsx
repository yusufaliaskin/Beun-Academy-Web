import { useEffect, useState } from 'react';
import { LegalDocumentView } from '../components/sections/LegalDocumentView';
import { contentRepository } from '../lib/content';
import type { LegalDocument } from '../types';

export function PrivacyPage() {
  const [doc, setDoc] = useState<LegalDocument | null>(null);

  useEffect(() => {
    let active = true;
    void contentRepository.getLegalDocument('privacy').then((data) => {
      if (active) setDoc(data);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <LegalDocumentView
      document={doc}
      fallbackTitle="Gizlilik Politikası"
      fallbackDescription="Kişisel verilerin işlenmesi ve gizlilik esaslarına ilişkin taslak bilgilendirme metni."
      path="/gizlilik"
    />
  );
}

import { Section } from '../components/layout/Section';
import { Button, GlassCard, SeoHead } from '../components/ui';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Sayfa Bulunamadı"
        description="Aradığınız sayfa bulunamadı. Ana sayfaya veya indirme sayfasına dönebilirsiniz."
      />
      <Section className="text-center">
        <GlassCard strong padding="lg" className="mx-auto max-w-lg bg-white">
          <p className="text-sm font-semibold text-[var(--color-brand-primary)]">
            404
          </p>
          <h1 className="mt-2 text-[length:var(--text-h2)] font-bold tracking-[-0.025em] text-[var(--color-navy-900)]">
            Aradığın sayfa burada değil.
          </h1>
          <p className="mt-3 text-sm text-[var(--color-slate-600)]">
            Bağlantı değişmiş veya sayfa taşınmış olabilir.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/" variant="primary">
              Ana sayfaya dön
            </Button>
            <Button to="/indir" variant="secondary">
              İndirme Merkezi
            </Button>
          </div>
        </GlassCard>
      </Section>
    </>
  );
}

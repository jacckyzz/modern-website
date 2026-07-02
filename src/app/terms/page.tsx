export const metadata = {
  title: 'Terms of Service | Sampada Agutale',
  description: 'Terms of service for sampadaagutale.dev',
};

export default function TermsPage() {
  return (
    <div className="pt-12 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold text-[var(--ink)] mb-8">Terms of Service</h1>

        <div className="max-w-none text-[var(--ink-3)] space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">
              Agreement to Terms
            </h2>
            <p>
              By accessing and using this website, you accept and agree to be bound by the terms
              and provision of this agreement.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information
              or software) on our website for personal, non-commercial transitory viewing only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">Disclaimer</h2>
            <p>
              The materials on our website are provided on an &apos;as is&apos; basis. We make no
              warranties, expressed or implied, and hereby disclaim and negate all other warranties
              including, without limitation, implied warranties or conditions of merchantability,
              fitness for a particular purpose, or non-infringement of intellectual property or
              other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">
              Limitations of Liability
            </h2>
            <p>
              In no event shall our company or its suppliers be liable for any damages (including,
              without limitation, damages for loss of data or profit, or due to business
              interruption) arising out of the use or inability to use the materials on our website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">Accuracy</h2>
            <p>
              The materials appearing on our website could include technical, typographical, or
              photographic errors. We do not warrant that any of the materials on our website are
              accurate, complete, or current.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

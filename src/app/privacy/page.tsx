export const metadata = {
  title: 'Privacy Policy | Sampada Agutale',
  description: 'Privacy policy for sampadaagutale.dev',
};

export default function PrivacyPage() {
  return (
    <div className="pt-12 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold text-[var(--ink)] mb-8">Privacy Policy</h1>

        <div className="max-w-none text-[var(--ink-3)] space-y-6">
          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">Introduction</h2>
            <p>
              Your privacy is important to us. This privacy policy explains how we collect, use,
              and protect your personal information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">
              Information We Collect
            </h2>
            <p>We may collect the following information:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Name and email address</li>
              <li>Usage data and analytics</li>
              <li>Device and browser information</li>
              <li>IP address</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">
              How We Use Your Information
            </h2>
            <p>We use your information to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Provide and improve our services</li>
              <li>Communicate with you</li>
              <li>Analyze usage patterns</li>
              <li>Ensure security and prevent fraud</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Access your personal data</li>
              <li>Request correction of your data</li>
              <li>Request deletion of your data</li>
              <li>Opt-out of communications</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-[var(--ink)] mt-8 mb-4">Contact Us</h2>
            <p>
              If you have questions about this privacy policy, please contact us at{' '}
              <a href="mailto:24sampadaagutale24@gmail.com" className="text-[var(--accent-analytics-text)] hover:underline">
                24sampadaagutale24@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

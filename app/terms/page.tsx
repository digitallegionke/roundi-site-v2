import { Footer } from '@/components/home/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms & Conditions - Roundi',
  description:
    "Roundi's Terms & Conditions, including the terms governing SMS communications such as one-time passcodes (OTP).",
  alternates: {
    canonical: 'https://roundi.africa/terms',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lastUpdated = 'August 18, 2026';

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Terms &amp; Conditions</h1>
          <p className="text-sm text-gray-500 mb-12">Last updated: {lastUpdated}</p>

          <div className="space-y-10">
            <section>
              <p className="text-base text-gray-700 leading-relaxed">
                These Terms &amp; Conditions ("Terms") govern your access to and use of Roundi's
                website, dashboard, mobile applications, and related services (the "Service"),
                operated by Roundi ("Roundi", "we", "us", or "our"). By creating an account or
                otherwise using the Service, you agree to these Terms and to our{' '}
                <a href="/privacy" className="text-[#162318] font-medium hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">1. Accounts</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                You must provide accurate information, including a valid phone number, when
                creating a Roundi account. You are responsible for maintaining the confidentiality
                of your account credentials and for all activity under your account.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">2. SMS &amp; One-Time Passcode (OTP) Messages</h2>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                By providing your mobile phone number and creating an account, you consent to
                receive text messages from Roundi at that number, including one-time passcodes
                (OTP) used to verify your identity when signing in. These are transactional,
                security-related messages required to access your account.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li>Message frequency varies and is generally limited to one OTP message per sign-in verification.</li>
                <li>Message and data rates may apply, depending on your mobile carrier and plan.</li>
                <li>Reply <strong>HELP</strong> to any message for assistance, or contact us at <a href="mailto:admin@roundi.africa" className="text-[#162318] font-medium hover:underline">admin@roundi.africa</a>.</li>
                <li>Reply <strong>STOP</strong> to opt out of non-essential messages. Because OTP messages are required to securely sign in to your account, opting out of them may limit your ability to access the Service; you may instead close your account by contacting us.</li>
                <li>Supported carriers are not liable for delayed or undelivered messages.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">3. Acceptable Use</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                You agree not to misuse the Service, including by attempting to gain unauthorized
                access to any account or system, interfering with the Service's operation, or
                using the Service for any unlawful purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">4. Intellectual Property</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                The Service, including its software, design, and content, is owned by Roundi and
                protected by intellectual property laws. We grant you a limited, non-exclusive,
                non-transferable license to use the Service in accordance with these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">5. Termination</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                We may suspend or terminate your access to the Service if you violate these Terms.
                You may stop using the Service and request account deletion at any time by
                contacting us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">6. Disclaimers &amp; Limitation of Liability</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                The Service is provided "as is" without warranties of any kind. To the fullest
                extent permitted by law, Roundi will not be liable for indirect, incidental, or
                consequential damages arising from your use of the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">7. Governing Law</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                These Terms are governed by the laws of Kenya, without regard to conflict of law
                principles.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">8. Changes to These Terms</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                We may update these Terms from time to time. Continued use of the Service after
                changes take effect constitutes acceptance of the updated Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">9. Contact Us</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                Roundi, Protectorate Flats, Mamlaka Road, Nairobi, Kenya
                <br />
                Email:{' '}
                <a href="mailto:admin@roundi.africa" className="text-[#162318] font-medium hover:underline">
                  admin@roundi.africa
                </a>
                <br />
                Phone: +254 722 235314
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

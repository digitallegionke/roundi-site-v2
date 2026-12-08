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

const lastUpdated = 'December 8, 2026';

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
                website, dashboard, mobile applications (including the Roundi Driver app), and related services (the "Service"),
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">3. Roundi Driver App</h2>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                If you use the Roundi Driver app, you also agree that:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li>You are at least 18, hold a valid driving licence for your vehicle, and will keep your details accurate.</li>
                <li>You will follow traffic laws and not operate your phone in an unsafe way while driving.</li>
                <li>Your location is shared while you have deliveries to do, including when the app is in the background, as described in our{' '}
                  <a href="/privacy" className="text-[#162318] font-medium hover:underline">Privacy Policy</a>.</li>
                <li>You will use customer details only to complete the delivery they relate to.</li>
                <li>You will take photos and signatures only as genuine proof of delivery.</li>
                <li>Mobile data used by the app may be charged by your carrier.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">4. Acceptable Use</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                You agree not to misuse the Service, including by attempting to gain unauthorized
                access to any account or system, interfering with the Service's operation, or
                using the Service for any unlawful purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">5. Intellectual Property</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                The Service, including its software, design, and content, is owned by Roundi and
                protected by intellectual property laws. We grant you a limited, non-exclusive,
                non-transferable license to use the Service in accordance with these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">6. Termination</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                We may suspend or terminate your access to the Service if you violate these Terms.
                You may stop using the Service and request account deletion at any time by
                contacting us. Drivers can also{' '}
                <a href="/delete-account" className="text-[#162318] font-medium hover:underline">
                  delete their account
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">7. Disclaimers &amp; Limitation of Liability</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                The Service is provided "as is" without warranties of any kind. To the fullest
                extent permitted by law, Roundi will not be liable for indirect, incidental, or
                consequential damages arising from your use of the Service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">8. App Stores</h2>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                If you download our app from Google Play or another app store, that store&apos;s terms also apply to the download. These Terms are between you and Roundi, not the store provider, and Roundi is responsible for the app and its support.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">9. Governing Law</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                These Terms are governed by the laws of Kenya, without regard to conflict of law
                principles.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">10. Changes to These Terms</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                We may update these Terms from time to time. Continued use of the Service after
                changes take effect constitutes acceptance of the updated Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">11. Contact Us</h2>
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

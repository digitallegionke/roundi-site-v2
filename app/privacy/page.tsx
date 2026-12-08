import { Footer } from '@/components/home/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Roundi',
  description:
    "Roundi's Privacy Policy explains what data we collect, how we use it, and how we protect it — including SMS and phone number data.",
  alternates: {
    canonical: 'https://roundi.africa/privacy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lastUpdated = 'December 8, 2026';

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-sm text-gray-500 mb-12">Last updated: {lastUpdated}</p>

          <div className="space-y-10">
            <section>
              <p className="text-base text-gray-700 leading-relaxed">
                Roundi ("Roundi", "we", "us", or "our") provides delivery management software for
                businesses in Kenya and across Africa. This Privacy Policy describes how we
                collect, use, share, and protect information when you use our website, dashboard,
                mobile applications, and related services (collectively, the "Service"),
                including the personal and phone number information of business owners, staff,
                drivers/riders, and end customers involved in deliveries managed on Roundi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">1. Information We Collect</h2>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li>
                  <strong>Account information:</strong> name, email address, phone number, and
                  password when you or your drivers create a Roundi account. Drivers using the Roundi
                  Driver app also give their vehicle and driving licence details, and may add a
                  profile photo.
                </li>
                <li>
                  <strong>Delivery and operational data:</strong> order details, delivery
                  addresses, driver locations and routes, and delivery status updates.
                </li>
                <li>
                  <strong>Communications data:</strong> messages you send us (e.g. via our contact
                  form) and the content and delivery status of SMS/text messages we send to you.
                </li>
                <li>
                  <strong>Usage data:</strong> log data, device information, and analytics
                  collected automatically when you use our website or apps.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">2. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li>To create and secure your account, including verifying your phone number.</li>
                <li>To operate the Service, including dispatching, tracking, and reporting on deliveries.</li>
                <li>To send you transactional and account-related communications, including one-time passcodes (OTP) via SMS for sign-in verification.</li>
                <li>To respond to support requests and improve the Service.</li>
                <li>To comply with legal obligations and protect against fraud and abuse.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">3. SMS &amp; Phone Number Data</h2>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                When you provide your mobile phone number to Roundi, we use it to send you
                service-related text messages, such as one-time passcodes (OTP) to verify your
                identity when signing in to your Roundi account. Message frequency varies based on
                your account activity (typically one message per sign-in verification).
                <strong> Message and data rates may apply.</strong>
              </p>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                <strong>
                  We do not sell, rent, or share your mobile phone number or SMS opt-in consent
                  with third parties for their own marketing or promotional purposes.
                </strong>{' '}
                Your phone number and related consent data are used solely to provide the Service
                and are shared only with the SMS/telecommunications providers we use to deliver
                messages on our behalf, and as described in Section 4 below.
              </p>
              <p className="text-base text-gray-700 leading-relaxed">
                To get help, reply <strong>HELP</strong> to any message from us, or contact us at{' '}
                <a href="mailto:admin@roundi.africa" className="text-[#162318] font-medium hover:underline">
                  admin@roundi.africa
                </a>
                . Where a message is not a required security/OTP message, you may reply{' '}
                <strong>STOP</strong> to opt out of future messages of that type.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">4. How We Share Information</h2>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                We share information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li>With service providers who help us operate the Service (e.g. cloud hosting, SMS delivery, analytics), under contractual confidentiality obligations.</li>
                <li>Between parties to a delivery (e.g. a driver and the business dispatching a delivery) as necessary to complete that delivery.</li>
                <li>To comply with applicable law, legal process, or governmental request.</li>
                <li>In connection with a merger, acquisition, or sale of assets, subject to this Privacy Policy continuing to apply.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">5. Data Security &amp; Retention</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                We use industry-standard technical and organizational measures to protect your
                information. We retain personal data for as long as necessary to provide the
                Service and for legitimate business or legal purposes, after which it is deleted
                or anonymized.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">6. Your Rights</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                Depending on your location, you may have the right to access, correct, delete, or
                port your personal data, and to withdraw consent to receive messages from us. To
                exercise any of these rights, contact us at{' '}
                <a href="mailto:admin@roundi.africa" className="text-[#162318] font-medium hover:underline">
                  admin@roundi.africa
                </a>
                . Drivers can also{' '}
                <a href="/delete-account" className="text-[#162318] font-medium hover:underline">
                  delete their account
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">7. Children's Privacy</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                The Service is not directed to children under 18, and we do not knowingly collect
                personal data from children.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">8. Changes to This Policy</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                We may update this Privacy Policy from time to time. We will post the updated
                version on this page with a new "Last updated" date.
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

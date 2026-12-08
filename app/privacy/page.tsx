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
                mobile applications (including the Roundi Driver app for Android and iOS), and related services (collectively, the "Service"),
                including the personal and phone number information of business owners, staff,
                drivers/riders, and end customers involved in deliveries managed on Roundi.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">1. The Roundi Driver App</h2>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                This section explains what the Roundi Driver app accesses on your phone. You can change these permissions in your phone settings.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li><strong>Location, including in the background:</strong> the app collects your precise location to show your position on the route map. While you have deliveries to do, it also sends your location, heading, speed and accuracy to Roundi so that those deliveries can be tracked. This continues when the app is in the background or the screen is off, for example while you use a maps app. A notification or location indicator on your phone shows that sharing is on. Sharing stops when you have no deliveries left to do.</li>
                <li><strong>Camera:</strong> used when you choose to take a photo as proof of delivery.</li>
                <li><strong>Photos:</strong> used only for the picture you pick as your profile photo. Your profile photo is stored at a web address that anyone who has the link can open.</li>
                <li><strong>Signatures:</strong> a recipient may sign on your screen as proof of delivery.</li>
                <li><strong>Notifications:</strong> used to show that location sharing is on.</li>
                <li><strong>Storage on your phone:</strong> your sign-in and recently loaded deliveries, including customer details, are kept on the device. Signing out removes the saved deliveries.</li>
              </ul>
              <p className="text-base text-gray-700 leading-relaxed mt-4">
                The app does not access your contacts or microphone.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">2. Information We Collect</h2>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li>
                  <strong>Account information:</strong> name, email address, phone number, and
                  password when you or your drivers create a Roundi account. Drivers using the Roundi
                  Driver app also give their vehicle and driving licence details, and may add a
                  profile photo.
                </li>
                <li>
                  <strong>Delivery and operational data:</strong> order details, delivery
                  addresses, recipient names and phone numbers, driver locations and routes, delivery status updates, proof-of-delivery photos and signatures, and the price per kilometre a driver sets.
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">3. How We Use Your Information</h2>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li>To create and secure your account, including verifying your phone number.</li>
                <li>To operate the Service, including dispatching, tracking, and reporting on deliveries.</li>
                <li>To send you transactional and account-related communications, including one-time passcodes (OTP) via SMS for sign-in verification.</li>
                <li>To respond to support requests and improve the Service.</li>
                <li>To comply with legal obligations and protect against fraud and abuse.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">4. SMS &amp; Phone Number Data</h2>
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
                messages on our behalf, and as described in Section 5 below.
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
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">5. How We Share Information</h2>
              <p className="text-base text-gray-700 leading-relaxed mb-4">
                We share information only in the following circumstances:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-base text-gray-700 leading-relaxed">
                <li>With the businesses and logistics partners you are connected to as a driver, including your name, phone number, profile photo, vehicle details, price per kilometre, availability, location during deliveries, and proof of delivery.</li>
                <li>With map and routing services (such as OpenFreeMap and OSRM), which receive technical data such as your IP address, the map area requested, and the coordinates of route points.</li>
                <li>With apps you choose to open from Roundi (such as Google Maps, Apple Maps, or WhatsApp), which receive the destination or phone number needed and apply their own privacy policies.</li>
                <li>With service providers who help us operate the Service (e.g. Supabase for sign-in, database and file storage, and providers of cloud hosting, SMS delivery and analytics), under contractual confidentiality obligations.</li>
                <li>Between parties to a delivery (e.g. a driver and the business dispatching a delivery) as necessary to complete that delivery.</li>
                <li>To comply with applicable law, legal process, or governmental request.</li>
                <li>In connection with a merger, acquisition, or sale of assets, subject to this Privacy Policy continuing to apply.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">6. Data Security &amp; Retention</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                We use industry-standard technical and organizational measures to protect your
                information, including encryption of data in transit. We retain personal data for as long as necessary to provide the
                Service and for legitimate business or legal purposes, after which it is deleted
                or anonymized.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">7. Your Rights</h2>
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
                </a>{' '}
                in the app or without it. Records of past deliveries, including proof of delivery,
                stay with the companies the driver delivered for.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">8. Children's Privacy</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                The Service is not directed to children under 18, and we do not knowingly collect
                personal data from children.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">9. Changes to This Policy</h2>
              <p className="text-base text-gray-700 leading-relaxed">
                We may update this Privacy Policy from time to time. We will post the updated
                version on this page with a new "Last updated" date.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-6">10. Contact Us</h2>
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

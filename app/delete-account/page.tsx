import { Footer } from '@/components/home/Footer';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Delete Your Account - Roundi',
  description: 'How to delete your Roundi Driver account, and what happens to your data.',
  alternates: {
    canonical: 'https://roundi.africa/delete-account',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const mailto = `mailto:admin@roundi.africa?subject=${encodeURIComponent('Delete my Roundi Driver account')}&body=${encodeURIComponent(
  'Please delete my Roundi Driver account.\n\nName:\nPhone number on the account:\nEmail on the account:',
)}`;

export default function DeleteAccountPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-12">Delete your Roundi Driver account</h1>

          <div className="space-y-10 text-base text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">In the app</h2>
              <ol className="list-decimal pl-6 space-y-2">
                <li>Open Roundi Driver and sign in.</li>
                <li>Go to <strong>Profile</strong>.</li>
                <li>Tap <strong>Delete account</strong> at the bottom.</li>
                <li>Enter your password and confirm.</li>
              </ol>
              <p className="mt-4">Finish any deliveries you have accepted first.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Without the app</h2>
              <p>
                Email{' '}
                <a href={mailto} className="text-[#162318] font-medium underline">
                  admin@roundi.africa
                </a>{' '}
                with your name and the phone number and email on your account. We may ask you to
                confirm the account is yours before deleting it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What is deleted</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Your name, phone number, email address and profile photo.</li>
                <li>Your vehicle and driving licence details.</li>
                <li>Your saved location history.</li>
                <li>Your connections to businesses and logistics partners.</li>
                <li>Your sign-in, unless you also use it for a Roundi business or partner account.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What is kept</h2>
              <p>
                Records of past deliveries stay with the companies you delivered for, no longer
                showing your name. We may also keep information the law requires us to keep. See
                our{' '}
                <Link href="/privacy" className="text-[#162318] font-medium underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

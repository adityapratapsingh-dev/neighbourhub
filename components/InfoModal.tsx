'use client';

import { Modal } from './Modal';

export type InfoTopic = 'terms' | 'privacy' | 'help';

const CONTENT: Record<InfoTopic, { title: string; body: string[] }> = {
  terms: {
    title: 'Terms of Service',
    body: [
      'NeighbourHub is a demo marketplace that connects neighbours with local professionals. Bookings made here are requests, not binding contracts, and no payment is taken.',
      'Professionals are responsible for the accuracy of their profiles, their availability and the quality of their work. Neighbours are responsible for providing accurate job details and safe access to the property.',
      'This demo stores your profile, bookings and job requests only in this browser. Clearing site data removes them.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'This demo does not send personal data to a server. Your name, email, bookings and job requests are saved in your browser’s local storage so the app keeps working between visits.',
      'No analytics, advertising or third-party trackers are used. You can remove all stored data at any time by clearing this site’s data in your browser settings.',
      'In a production deployment, account data would be encrypted in transit and at rest, with clear retention and deletion controls.',
    ],
  },
  help: {
    title: 'Help Centre',
    body: [
      'Booking a pro: browse or search, open a profile, choose a date and time, then send a request. You can cancel free of charge from My Bookings.',
      'Posting a job: open the Job Board, describe what you need and set a budget. Your request appears instantly and can be removed whenever you like.',
      'Becoming a pro: use Become a Pro to publish a profile with your services, rate and availability. It appears in search straight away.',
    ],
  },
};

export function InfoModal({ topic, onClose }: { topic: InfoTopic | null; onClose: () => void }) {
  const content = topic ? CONTENT[topic] : null;

  return (
    <Modal open={content !== null} onClose={onClose} labelledBy="info-title">
      {content && (
        <div className="p-6 sm:p-7">
          <h2 id="info-title" className="text-xl font-bold tracking-tight text-gray-900">
            {content.title}
          </h2>
          <div className="mt-4 space-y-3">
            {content.body.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-gray-600">
                {paragraph}
              </p>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-800"
          >
            Got it
          </button>
        </div>
      )}
    </Modal>
  );
}

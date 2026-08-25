import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Messaging Terms | Phi Delta Theta Massachusetts Epsilon',
  description: 'Messaging Terms & SMS Policy for Phi Delta Theta — Massachusetts Epsilon Chapter',
};

/**
 * Messaging Terms Page Component
 * Renders terms for the dues reminder text message and email communication program.
 *
 * @returns JSX element for the Messaging Terms page.
 */
export default function MessagingTermsPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Messaging Terms</h1>
      <p className={styles.subtitle}>Phi Delta Theta — Massachusetts Epsilon</p>

      <article className={styles.content}>
        <div className={styles.lead}>
          <strong className={styles.leadTitle}>Dues reminder messaging program</strong>
          <p>
            Phi Delta Theta — Massachusetts Epsilon sends dues reminders to chapter members by text
            message and email.
          </p>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Who receives messages</h2>
          <p>
            Active members, early alumni, and members on temporary leave who owe chapter dues and have
            provided a mobile number to the chapter.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How you opt in</h2>
          <p>
            Members provide their mobile number when joining the chapter roster or updating their
            contact information, and consent to receive dues reminders at that time. Consent is
            recorded on the chapter contact form.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>What we send</h2>
          <p>
            Reminders about dues instalments that are upcoming, due today, or overdue. Messages include
            the amount owed, the due date, and how to pay. We do not send marketing or promotional
            messages through this program.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Message frequency</h2>
          <p>
            Varies with your payment schedule. Typically no more than a few messages per semester, and
            never more than one message per day.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Cost</h2>
          <p>
            We do not charge for these messages. <strong>Message and data rates may apply</strong>{' '}
            depending on your mobile plan.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Opting out</h2>
          <p>
            Reply <strong>STOP</strong> to any message to stop receiving texts. You will receive one
            confirmation message and no further texts. Opting out does not affect email reminders and
            does not change what you owe.
          </p>
          <p>
            Reply <strong>HELP</strong> for help, or contact{' '}
            <a className={styles.link} href="mailto:treasurer@nuphidelts.org">
              treasurer@nuphidelts.org
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Carriers</h2>
          <p>Carriers are not liable for delayed or undelivered messages.</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Privacy</h2>
          <p>
            See our{' '}
            <Link className={styles.link} href="/privacy">
              Privacy Policy
            </Link>
            . We do not sell or share mobile numbers or SMS consent with third parties for marketing.
          </p>
        </section>

        <footer className={styles.lastUpdated}>
          <p>Last updated: August 2026</p>
        </footer>
      </article>
    </main>
  );
}

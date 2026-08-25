import React from 'react';
import { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | Phi Delta Theta Massachusetts Epsilon',
  description: 'Privacy Policy for Phi Delta Theta — Massachusetts Epsilon Chapter',
};

/**
 * Privacy Policy Page Component
 * Renders the chapter's data collection, usage, sharing, SMS terms, and contact choices policy.
 *
 * @returns JSX element for the Privacy Policy page.
 */
export default function PrivacyPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Privacy Policy</h1>
      <p className={styles.subtitle}>Phi Delta Theta — Massachusetts Epsilon</p>

      <article className={styles.content}>
        <p className={styles.lead}>
          Phi Delta Theta — Massachusetts Epsilon (&quot;the chapter&quot;) collects and uses personal
          information about its members to administer chapter membership and finances. This policy
          explains what we collect, why, and who it is shared with.
        </p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>What we collect</h2>
          <ul className={styles.list}>
            <li className={styles.listItem}>Name, class year, and membership status</li>
            <li className={styles.listItem}>Bond number</li>
            <li className={styles.listItem}>Mobile phone number and email address</li>
            <li className={styles.listItem}>Dues owed, payments made, and payment plan details</li>
          </ul>
          <p>
            We collect this information directly from members when they join the chapter roster or
            update their contact details.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Why we collect it</h2>
          <ul className={styles.list}>
            <li className={styles.listItem}>To calculate and communicate the dues each member owes</li>
            <li className={styles.listItem}>
              To send reminders about upcoming, due, and overdue dues payments
            </li>
            <li className={styles.listItem}>To keep chapter financial records</li>
          </ul>
          <p>We do not sell personal information, and we do not share it for advertising.</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Who it is shared with</h2>
          <p>We use third-party service providers to deliver messages and store chapter records:</p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>Brevo</strong> — sends dues reminder emails on our behalf
            </li>
            <li className={styles.listItem}>
              <strong>Twilio</strong> — sends dues reminder text messages on our behalf
            </li>
            <li className={styles.listItem}>
              <strong>Google</strong> — stores the chapter&apos;s financial records
            </li>
          </ul>
          <p>These providers process information only to provide those services.</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Text messages</h2>
          <p>
            Members who provide a mobile number may receive dues reminders by SMS. Message frequency
            varies with your payment schedule and is typically no more than a few messages per semester.
            Message and data rates may apply. Reply <strong>STOP</strong> to any message to opt out, or{' '}
            <strong>HELP</strong> for help. Opting out of text messages does not affect email reminders
            or your dues obligation.
          </p>
          <p>
            We do not share mobile numbers or SMS consent with third parties or affiliates for marketing
            purposes.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How long we keep it</h2>
          <p>
            Contact details are retained while you are an active member and for a reasonable period
            afterwards for financial recordkeeping. Financial records are retained as required for the
            chapter&apos;s accounting and reporting.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Your choices</h2>
          <p>
            You can update your contact details, opt out of text messages, or ask what information we
            hold about you by contacting the VP Finance at{' '}
            <a className={styles.link} href="mailto:treasurer@nuphidelts.org">
              treasurer@nuphidelts.org
            </a>
            .
          </p>
        </section>

        <footer className={styles.lastUpdated}>
          <p>Last updated: August 2026</p>
        </footer>
      </article>
    </main>
  );
}

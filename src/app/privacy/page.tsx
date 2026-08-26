import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy | Phi Delta Theta Massachusetts Epsilon',
  description:
    'Privacy Policy for Phi Delta Theta – Massachusetts Epsilon (Northeastern University)',
};

/**
 * Privacy Policy Page Component
 * Mirrors the compliance privacy policy covering data collection, usage, sharing, SMS terms, and member choices.
 *
 * @returns JSX element for the Privacy Policy page.
 */
export default function PrivacyPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Privacy Policy</h1>
      <p className={styles.subtitle}>
        Phi Delta Theta – Massachusetts Epsilon (Northeastern University)
      </p>
      <p className={styles.lastUpdated}>Last updated: 25 August 2026</p>

      <article className={styles.content}>
        <p className={styles.lead}>
          This policy explains what personal information the chapter holds about its members, why it
          holds it, and who it is shared with. It covers the chapter&apos;s dues administration and the
          reminder messages sent as part of it.
        </p>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Who we are</h2>
          <p>
            Phi Delta Theta – Massachusetts Epsilon is the Northeastern University chapter of the
            Phi Delta Theta Fraternity. Questions about this policy, or about information we hold
            about you, go to{' '}
            <a className={styles.link} href="mailto:treasurer@nuphidelts.org">
              <strong>treasurer@nuphidelts.org</strong>
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>What we collect</h2>
          <p>For each member of the chapter we hold:</p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>Name and bond number</strong> — the fraternity membership number that
              identifies you across chapter records
            </li>
            <li className={styles.listItem}>
              <strong>Mobile phone number</strong> — used to send dues reminders by SMS, if you have
              consented to receive them
            </li>
            <li className={styles.listItem}>
              <strong>Email address</strong> — used to send dues reminders by email
            </li>
            <li className={styles.listItem}>
              <strong>Membership status and class year</strong> — active, early alumnus, or
              temporary leave, which determine the dues owed
            </li>
            <li className={styles.listItem}>
              <strong>Dues and payment records</strong> — the amount owed, any payment plan agreed,
              and the date and amount of each payment received
            </li>
          </ul>
          <p>
            We collect this information directly from you, from the chapter roster, and from the
            opt-in form linked below.
          </p>
          <p>
            <strong>
              We do not collect payment card details, bank account numbers, or any financial
              credentials.
            </strong>{' '}
            Payments are made through Zelle or Venmo directly between you and the chapter treasurer;
            we record only that a payment arrived, when, and for how much.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How we use it</h2>
          <p>Solely to administer chapter membership and dues:</p>
          <ul className={styles.list}>
            <li className={styles.listItem}>calculating what each member owes</li>
            <li className={styles.listItem}>
              sending reminders about upcoming, due, and overdue payments
            </li>
            <li className={styles.listItem}>
              recording payments received and maintaining the chapter&apos;s financial records
            </li>
            <li className={styles.listItem}>contacting members about their dues account</li>
          </ul>
          <p>
            We do not use this information for advertising or marketing of any kind, and we do not
            send promotional messages.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Who it is shared with</h2>
          <p>
            <strong>
              We do not sell, rent, or share personal information — including mobile numbers and SMS
              consent — with any third party or affiliate for their own marketing or promotional
              purposes.
            </strong>
          </p>
          <p>
            We use service providers who process information <strong>solely on our instructions</strong>{' '}
            to deliver our own messages and store our own records. They are not permitted to use it for
            any purpose of their own:
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>Brevo</strong> — delivers our dues reminder emails
            </li>
            <li className={styles.listItem}>
              <strong>Twilio</strong> — delivers our dues reminder text messages
            </li>
            <li className={styles.listItem}>
              <strong>Google</strong> — stores the chapter&apos;s financial records
            </li>
          </ul>
          <p>
            No other party receives this information. We do not share it with the national
            fraternity, the university, or any other organisation except where we are required to by
            law.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Text messages</h2>
          <p>
            If you have opted in to receive text messages, we send dues reminders to the mobile
            number you gave us.
          </p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>Message frequency varies</strong> with your payment plan and is{' '}
              <strong>at most one message per day</strong>.
            </li>
            <li className={styles.listItem}>
              <strong>Message and data rates may apply.</strong>
            </li>
            <li className={styles.listItem}>
              <strong>Reply STOP</strong> to any message to stop receiving them.{' '}
              <strong>Reply HELP</strong> for help, or email{' '}
              <a className={styles.link} href="mailto:treasurer@nuphidelts.org">
                treasurer@nuphidelts.org
              </a>
              .
            </li>
            <li className={styles.listItem}>
              <strong>Consent to receive text messages is not a condition of membership</strong>, of
              any payment, or of any service from the chapter. Members who do not opt in still
              receive dues notices by email and are not disadvantaged in any way.
            </li>
          </ul>
          <p>
            Full terms:{' '}
            <Link className={styles.link} href="/messaging-terms">
              Text Message Terms
            </Link>
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How long we keep it</h2>
          <p>
            Dues and payment records are kept for the chapter&apos;s financial history. Contact
            details are kept while you are a member of the chapter and removed on request.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Your choices</h2>
          <p>You can, at any time:</p>
          <ul className={styles.list}>
            <li className={styles.listItem}>
              <strong>stop text messages</strong> — reply STOP, or email us
            </li>
            <li className={styles.listItem}>
              <strong>correct your contact details</strong> — email us
            </li>
            <li className={styles.listItem}>
              <strong>ask what we hold about you</strong>, or ask us to delete your contact details —
              email us
            </li>
          </ul>
          <p>
            Email{' '}
            <a className={styles.link} href="mailto:treasurer@nuphidelts.org">
              <strong>treasurer@nuphidelts.org</strong>
            </a>{' '}
            for any of these.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Changes</h2>
          <p>If this policy changes we will update the date at the top of this page.</p>
        </section>

        <hr className={styles.divider} />

        <div className={styles.signoff}>
          <p>Phi Delta Theta – Massachusetts Epsilon · Northeastern University · Boston, MA</p>
          <p>
            <a className={styles.link} href="mailto:treasurer@nuphidelts.org">
              <strong>treasurer@nuphidelts.org</strong>
            </a>
          </p>
        </div>
      </article>
    </main>
  );
}

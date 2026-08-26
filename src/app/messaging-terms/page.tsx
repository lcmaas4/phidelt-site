import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Text Message Terms and Conditions | Phi Delta Theta Massachusetts Epsilon',
  description:
    'Text Message Terms and Conditions for Phi Delta Theta – Massachusetts Epsilon (Northeastern University)',
};

/**
 * Text Message Terms and Conditions Page Component
 * Mirrors the compliance terms for dues reminders SMS program.
 *
 * @returns JSX element for the Text Message Terms and Conditions page.
 */
export default function MessagingTermsPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Text Message Terms and Conditions</h1>
      <p className={styles.subtitle}>
        Phi Delta Theta – Massachusetts Epsilon (Northeastern University)
      </p>
      <p className={styles.lastUpdated}>Last updated: 25 August 2026</p>

      <article className={styles.content}>
        <div className={styles.noticeBox}>
          <p>
            <strong>
              Consent to receive text messages is not a condition of membership, of any purchase,
              or of any service from Phi Delta Theta – Massachusetts Epsilon.
            </strong>
          </p>
          <p>
            Members who do not opt in still receive dues notices by email and are not
            disadvantaged in any way.
          </p>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>The programme</h2>
          <p>
            Phi Delta Theta – Massachusetts Epsilon sends dues reminders by SMS to initiated
            members of the chapter who have opted in and who owe dues.
          </p>
          <p>
            Messages tell a member that a dues instalment is upcoming, due today, or overdue.
            Each message identifies the chapter by name and includes the amount owed, the due
            date, the remaining balance, and how to pay.
          </p>
          <p>
            <strong>
              These messages are transactional. They contain no marketing or promotional content of
              any kind.
            </strong>
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Who receives messages</h2>
          <p>
            Only current initiated members of this chapter who have opted in and who owe dues. There
            is no purchased, rented, or third-party list.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How to opt in</h2>
          <p>
            By ticking the SMS consent box on the chapter&apos;s member contact form. The box is
            optional and unchecked by default; you must actively tick it to be enrolled.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Message frequency</h2>
          <p>
            <strong>Message frequency varies</strong> with your payment plan and is{' '}
            <strong>at most one message per day</strong>.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Cost</h2>
          <p>
            <strong>Message and data rates may apply.</strong> These are charged by your mobile
            carrier, not by us. Check your plan if you are unsure.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How to stop messages</h2>
          <p>
            <strong>Reply STOP</strong> to any message. You will receive one confirmation that you
            have been unsubscribed, and no further messages after that.
          </p>
          <p>
            You may also email{' '}
            <a className={styles.link} href="mailto:treasurer@nuphidelts.org">
              <strong>treasurer@nuphidelts.org</strong>
            </a>{' '}
            and ask to be removed.
          </p>
          <p>
            Opting out of text messages does not remove you from the chapter and does not change
            what you owe. You will continue to receive dues notices by email.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>How to get help</h2>
          <p>
            <strong>Reply HELP</strong> to any message, or email{' '}
            <a className={styles.link} href="mailto:treasurer@nuphidelts.org">
              <strong>treasurer@nuphidelts.org</strong>
            </a>
            .
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Carriers</h2>
          <p>Mobile carriers are not liable for delayed or undelivered messages.</p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Your information</h2>
          <p>
            <strong>
              We do not sell, rent, or share mobile numbers or SMS consent with any third party or
              affiliate for their own marketing or promotional purposes.
            </strong>{' '}
            The only parties who process this information are our service providers (Brevo for
            email, Twilio for SMS, Google for records storage), acting solely on our instructions to
            deliver these messages.
          </p>
          <p>
            Full details:{' '}
            <Link className={styles.link} href="/privacy">
              Privacy Policy
            </Link>
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Changes</h2>
          <p>If these terms change we will update the date at the top of this page.</p>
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

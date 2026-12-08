import { Check } from 'lucide-react';
import styles from './Join.module.css';

// Where "email us" goes. Placeholder: confirm the right inbox.
const HELP_EMAIL = 'support@avcommunity.com';

// done: ticked off; current: where the request is now (the raised white
// card); next: still to come.
const STEPS = [
  { state: 'done', title: 'Request received', text: 'We have your details' },
  { state: 'current', title: 'Under review', text: 'Within 24 hours' },
  { state: 'next', title: 'Welcome email', text: 'Your invitation to sign in' },
];

// The blue card that takes the banner's place once the join form is sent.
export function JoinReceived() {
  return (
    <section className={`${styles.status} ${styles.received}`} role="status">
      <span className={`${styles.receivedCircle} rise-in`}>
        <Check className={styles.receivedTick} strokeWidth={1.2} aria-hidden="true" />
      </span>

      <h1 className={`${styles.receivedTitle} rise-in`} style={{ '--delay': '0.15s' }}>You’re almost in</h1>
      <p className={`${styles.receivedText} rise-in`} style={{ '--delay': '0.3s' }}>
        Thanks for asking to join AV Community. Our team reviews every membership request personally, and yours is next.
        Expect an email from us within 24 hours.
      </p>

      <ol className={styles.steps}>
        {STEPS.map(({ state, title, text }, i) => (
          <li
            key={title}
            className={`${styles.step} ${styles[`step_${state}`]} rise-in`}
            style={{ '--delay': `${0.45 + i * 0.12}s` }}
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <span className={styles.stepBadge}>
              {state === 'done' ? <Check strokeWidth={2.5} aria-label="Done" /> : i + 1}
            </span>
            <span className={styles.stepTitle}>{title}</span>
            <span className={styles.stepText}>{text}</span>
          </li>
        ))}
      </ol>

      <p className={`${styles.receivedNote} rise-in`} style={{ '--delay': '0.85s' }}>
        Nothing in your inbox by then? Check your spam folder, or <a href={`mailto:${HELP_EMAIL}`}>email us</a> and we&apos;ll
        look into it right away.
      </p>
    </section>
  );
}

import { Reveal } from '@/components/ui/Reveal';
import { ReasonsSlider } from './ReasonsSlider';
import styles from './Join.module.css';

const reasons = [
  'Content built around what matters most: data, security, performance, costs and AI.',
  'Every member is personally welcomed, so you’re in the company of people who do this work.',
  'Clear guidance you can use in your everyday work.',
  'Talk to people who get your work, without explaining it from scratch.',
  'Get first word on roundtables, meetups and sessions near you.',
  'No cost and no commitment. Leave anytime.',
];

// The six reasons to join, as a slider.
export function WhyJoin() {
  return (
    <Reveal className={`${styles.panel} ${styles.why}`}>
      <ReasonsSlider title="Six reasons to join" reasons={reasons} />
    </Reveal>
  );
}

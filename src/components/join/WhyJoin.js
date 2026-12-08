import { Reveal } from '@/components/ui/Reveal';
import { ReasonsSlider } from './ReasonsSlider';
import styles from './Join.module.css';

// `title` shows only on the centre (highlighted) card, as in the design.
const reasons = [
  { title: 'Focused content:', text: 'Content built around what matters most: data, security, performance, costs and AI.' },
  { title: 'Exclusive circle:', text: 'Every member is personally welcomed, so you’re in the company of people who do this work.' },
  { title: 'Practical guidance:', text: 'Clear guidance you can use in your everyday work.' },
  { title: 'Real peers:', text: 'Talk to people who get your work, without explaining it from scratch.' },
  { title: 'First word:', text: 'Get first word on roundtables, meetups and sessions near you.' },
  { title: 'Free to join:', text: 'No cost and no commitment. Leave anytime.' },
];

// The six reasons to join, as a slider.
export function WhyJoin() {
  return (
    <Reveal className={`${styles.panel} ${styles.why}`}>
      <ReasonsSlider title="Six reasons to join" reasons={reasons} />
    </Reveal>
  );
}

'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import styles from './Join.module.css';

const MAX_TOPICS = 10;

// Chips for the member's topics, with our own suggestion list (the browser's
// <datalist> dropdown is unreliable on Windows). Typing filters the list;
// clicking a suggestion or pressing Enter adds it; Enter or a comma also adds
// whatever was typed; Backspace in an empty box takes the last chip off.
export function TopicsInput({ value, onChange, suggestions = [], label }) {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef(null);
  const inputRef = useRef(null);
  const listId = useId();
  const has = (topic) => value.some((t) => t.toLowerCase() === topic.toLowerCase());

  const query = text.trim().toLowerCase();
  const options = suggestions.filter((s) => !has(s) && (!query || s.toLowerCase().includes(query)));
  const full = value.length >= MAX_TOPICS;
  const showList = open && !full && options.length > 0;

  // Close the list on a click anywhere outside the box.
  useEffect(() => {
    const onDown = (e) => { if (!boxRef.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const add = (raw) => {
    const topic = raw.trim().replace(/,$/, '').trim();
    setText('');
    setActive(-1);
    if (topic && !has(topic) && !full) onChange([...value, topic]);
  };
  const remove = (topic) => onChange(value.filter((t) => t !== topic));

  const onInput = (e) => {
    const next = e.target.value;
    setOpen(true);
    setActive(-1);
    if (next.endsWith(',')) add(next);
    else setText(next);
  };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      add(showList && active >= 0 ? options[active] : text);
    } else if (e.key === 'Escape') {
      setOpen(false);
    } else if (e.key === 'Backspace' && !text && value.length) {
      remove(value[value.length - 1]);
    }
  };

  return (
    <div
      ref={boxRef}
      className={`${styles.chips} ${styles.topicsBox}`}
      onClick={() => { inputRef.current?.focus(); setOpen(true); }}
    >
      {value.map((topic) => (
        <span key={topic} className={styles.chip}>
          {topic}
          <button
            type="button"
            className={styles.chipRemove}
            aria-label={`Remove ${topic}`}
            onClick={(e) => { e.stopPropagation(); remove(topic); }}
          >
            <X aria-hidden="true" />
          </button>
        </span>
      ))}
      {!full && (
        <input
          ref={inputRef}
          className={styles.chipInput}
          value={text}
          onChange={onInput}
          onKeyDown={onKeyDown}
          onFocus={() => setOpen(true)}
          onBlur={() => { if (text.trim()) add(text); }}
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-label={label}
          placeholder={value.length ? '' : 'Add a topic'}
        />
      )}
      {suggestions.length > 0 && !full && (
        <ChevronDown className={styles.topicsArrow} aria-hidden="true" />
      )}
      {showList && (
        <ul id={listId} role="listbox" className={styles.topicsMenu}>
          {options.map((s, i) => (
            <li
              key={s}
              role="option"
              aria-selected={i === active}
              className={`${styles.topicsOption} ${i === active ? styles.topicsOptionActive : ''}`}
              // mousedown, not click, so the input's blur doesn't run first.
              onMouseDown={(e) => { e.preventDefault(); add(s); }}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

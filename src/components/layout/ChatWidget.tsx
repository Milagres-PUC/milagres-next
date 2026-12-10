"use client";

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Send } from 'lucide-react';
import { college, combos } from '@/data/college';
import styles from './ChatWidget.module.css';

type Msg = { from: 'bot' | 'me'; text: string };

const phones = college.phones.join(' / ');
const intents: { k: string[]; a: string }[] = [
  { k: ['hi', 'hello', 'hey', 'namaste'], a: 'Hello! I can help with admissions, combinations, fees, address and contact details. What would you like to know?' },
  { k: ['admission', 'apply', 'join', 'form', 'enroll', 'seat'], a: `Admissions are open for 2027–28. Use the Admission Form button at the top, or call ${phones}.` },
  { k: ['course', 'stream', 'science', 'commerce', 'combination', 'pcmb', 'pcmc', 'csba', 'heba', 'ceba', 'seba', 'subject'], a: `Combinations: ${combos.map((c) => c.code).join(', ')}. Science (PCMB, PCMC) is new from 2027–28. See the Combinations page for subjects.` },
  { k: ['fee', 'fees', 'cost', 'price'], a: `For the current fee details, please call the office on ${college.phones[0]}.` },
  { k: ['document', 'documents', 'eligibility'], a: 'Please contact the college office for eligibility and the list of documents. The Admission Details page has the contact options.' },
  { k: ['scholarship'], a: 'There is a scholarship for meritorious students, and special consideration in fees and uniforms for girls. Conditions apply.' },
  { k: ['address', 'where', 'location', 'reach', 'map', 'directions'], a: `We are at ${college.address}. The Contact page has a map.` },
  { k: ['phone', 'call', 'number', 'contact', 'email', 'mail'], a: `Call ${phones} or email ${college.email}.` },
  { k: ['principal', 'head'], a: `The principal is ${college.principal}.` },
  { k: ['since', 'established', 'founded', 'history'], a: `Milagres PU College has been serving students since ${college.since}, in Hampankatta, Mangaluru.` },
  { k: ['result', 'percentage', 'topper', 'marks'], a: 'Our II PU board result for 2025–26 was 98%. See the Results page.' },
  { k: ['faculty', 'teacher', 'lecturer', 'staff'], a: 'See the Faculty page for the principal, lecturers and supporting staff.' },
  { k: ['rule', 'timing', 'timings', 'uniform', 'attendance', 'mobile', 'late'], a: 'College starts at 8.55 am; be in by 8.50 am. The Rules and Regulations page covers attendance, uniform, phones and more.' },
  { k: ['sport', 'club', 'nss', 'alumni', 'calendar', 'programme'], a: 'See Sports and Clubs, the Calendar and Alumni pages from the menu.' },
  { k: ['counselling', 'counseling', 'career', 'guidance'], a: 'We offer in-campus counselling, career guidance and remedial classes. See the Counselling page.' },
  { k: ['thanks', 'thank', 'ok', 'okay'], a: 'Happy to help! Ask me anything else about the college.' },
];
const fallback = `I don't have that one. Try asking about admissions, combinations, fees, address or contact, or call ${college.phones[0]}.`;

function answer(text: string) {
  const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
  for (const i of intents) if (i.k.some((k) => words.includes(k))) return i.a;
  return fallback;
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: 'Hi! Ask me about admissions, combinations, fees or contact details.' }]);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, open]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setMsgs((m) => [...m, { from: 'me', text: t }, { from: 'bot', text: answer(t) }]);
    setText('');
  };

  return (
    <>
      {open && (
        <div className={styles.panel} role="dialog" aria-label="Chat helper">
          <div className={styles.head}>
            <span className={styles.title}><Image src="/images/branding/logo.jpg" alt="" width={32} height={40} className={styles.headLogo} />Ask Milagres</span>
            <button onClick={() => setOpen(false)} aria-label="Close chat"><X size={20} /></button>
          </div>
          <div className={styles.body}>
            {msgs.map((m, i) => <div key={i} className={m.from === 'me' ? styles.me : styles.bot}>{m.text}</div>)}
            <div ref={end} />
          </div>
          <form onSubmit={send} className={styles.form}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question" aria-label="Your question" />
            <button type="submit" aria-label="Send"><Send size={18} /></button>
          </form>
        </div>
      )}
      <button className={styles.fab} onClick={() => setOpen((o) => !o)} aria-label="Open chat helper"><Image src="/images/branding/logo.jpg" alt="" width={46} height={57} className={styles.fabLogo} priority={false} /></button>
    </>
  );
}

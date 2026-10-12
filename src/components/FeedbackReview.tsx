'use client';

import { useState } from 'react';
import styled from 'styled-components';

const STOPS = [
  { bg: [242, 169, 141], dark: [107, 42, 28], eyeH: 46, mouth: 92 },
  { bg: [240, 206, 106], dark: [74, 58, 22], eyeH: 16, mouth: 128 },
  { bg: [217, 232, 92], dark: [34, 51, 24], eyeH: 50, mouth: 158 },
];
const lerp = (a: number, b: number, f: number) => a + (b - a) * f;
const mix = (a: number[], b: number[], f: number) => a.map((v, i) => Math.round(lerp(v, b[i], f)));

function sample(value: number) {
  const t = value / 100;
  const [a, b, f] = t <= 0.5 ? [STOPS[0], STOPS[1], t / 0.5] : [STOPS[1], STOPS[2], (t - 0.5) / 0.5];
  return {
    bg: mix(a.bg, b.bg, f as number),
    dark: mix(a.dark, b.dark, f as number),
    eyeH: lerp(a.eyeH, b.eyeH, f as number),
    mouth: lerp(a.mouth, b.mouth, f as number),
  };
}

export default function FeedbackReview() {
  const [value, setValue] = useState(82);
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(false);

  const s = sample(value);
  const label = value < 34 ? 'BAD' : value < 67 ? 'NOT BAD' : 'GOOD';
  const eyeY = 83 - s.eyeH / 2;

  const submit = async () => {
    if (note.trim().length < 3) {
      setMsg('Please write a short note before submitting.');
      return;
    }
    setSending(true);
    setMsg('');
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: value, note }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setDone(true);
      else setMsg(data.message || 'Could not send feedback.');
    } catch {
      setMsg('Network error. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Card style={{ ['--bg' as string]: `rgb(${s.bg})`, ['--dark' as string]: `rgb(${s.dark})`, ['--soft' as string]: `rgba(${s.dark},.55)` }}>
      <Question>How was your shopping<br />experience?</Question>

      <Face viewBox="0 0 300 190" aria-hidden="true">
        <rect x="80" y={eyeY} width="46" height={s.eyeH} rx={s.eyeH / 2} fill="var(--dark)" />
        <rect x="174" y={eyeY} width="46" height={s.eyeH} rx={s.eyeH / 2} fill="var(--dark)" />
        <path d={`M 100 128 Q 150 ${s.mouth} 200 128`} fill="none" stroke="var(--dark)" strokeWidth="17" strokeLinecap="round" />
      </Face>

      <Label>{label}</Label>

      <input type="range" min={0} max={100} value={value} onChange={(e) => setValue(Number(e.target.value))} aria-label="Rate your shopping experience" />
      <Scale>
        <span className={value < 34 ? 'on' : ''}>Bad</span>
        <span className={value >= 34 && value < 67 ? 'on' : ''}>Not bad</span>
        <span className={value >= 67 ? 'on' : ''}>Good</span>
      </Scale>

      <Note
        value={note}
        onChange={(e) => setNote(e.target.value)}
        maxLength={1000}
        placeholder="Tell us why (required)"
        disabled={done}
      />
      {msg && <Msg>{msg}</Msg>}

      {done ? (
        <Msg>Thanks for your feedback!</Msg>
      ) : (
        <Submit onClick={submit} disabled={sending}>{sending ? 'Sending…' : 'Submit →'}</Submit>
      )}
    </Card>
  );
}

const Card = styled.div`
  max-width: 420px;
  margin: 24px auto;
  padding: 26px;
  border-radius: 28px;
  background: var(--bg);
  color: var(--dark);
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: background-color 0.25s ease;

  input[type='range'] {
    -webkit-appearance: none;
    appearance: none;
    width: 100%;
    height: 6px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.35);
    outline: none;
    margin: 6px 0 0;
  }
  input[type='range']::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 34px; height: 34px; border-radius: 50%;
    background: var(--dark); border: 3px solid rgba(255, 255, 255, 0.6);
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25); cursor: grab;
  }
  input[type='range']::-moz-range-thumb {
    width: 34px; height: 34px; border-radius: 50%;
    background: var(--dark); border: 3px solid rgba(255, 255, 255, 0.6);
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25); cursor: grab;
  }
`;

const Question = styled.h2`
  margin: 0;
  text-align: center;
  font-size: 20px;
  line-height: 1.3;
  font-weight: 700;
`;

const Face = styled.svg`
  width: 100%;
  max-height: 190px;
  overflow: visible;
`;

const Label = styled.div`
  text-align: center;
  font-size: 40px;
  font-weight: 800;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 2px var(--dark);
  letter-spacing: 1px;
  user-select: none;
`;

const Scale = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: var(--soft);
  .on { color: var(--dark); }
`;

const Note = styled.textarea`
  width: 100%;
  min-height: 90px;
  border: none;
  border-radius: 16px;
  padding: 12px 14px;
  background: rgba(255, 255, 255, 0.45);
  color: var(--dark);
  font-family: inherit;
  font-size: 14px;
  resize: vertical;
  outline: none;
  box-sizing: border-box;
  &::placeholder { color: var(--soft); }
`;

const Msg = styled.p`
  margin: 0;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
`;

const Submit = styled.button`
  border: none;
  border-radius: 30px;
  padding: 15px 22px;
  background: var(--dark);
  color: var(--bg);
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;
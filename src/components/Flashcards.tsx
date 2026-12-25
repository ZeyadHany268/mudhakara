import React from 'react';
import type { QuizQ } from '../content/types';

/**
 * The flashcard deck: one card at a time, question on the front, answer and the
 * reason on the back. It is built from the lecture's own quiz, so a deck exists
 * wherever the content already has questions.
 */
export function Flashcards({ questions, title }: { questions: QuizQ[]; title?: string }) {
    const [i, setI] = React.useState(0);
    const [flipped, setFlipped] = React.useState(false);
    const [seen, setSeen] = React.useState<Set<number>>(() => new Set([0]));

    if (!questions.length) return null;
    const q = questions[Math.min(i, questions.length - 1)];
    const answer = q.options[q.correct];

    const go = (step: number) => {
        const next = (i + step + questions.length) % questions.length;
        setI(next);
        setFlipped(false);
        setSeen((prev) => {
            const copy = new Set(prev);
            copy.add(next);
            return copy;
        });
    };

    return (
        <div className="fc-deck">
            <div className="fc-top">
                <span className="fc-count">{`بطاقة ${i + 1} من ${questions.length}`}</span>
                <span className="fc-hint">{title ?? 'دوس على البطاقة عشان تشوف الإجابة'}</span>
            </div>

            <button
                type="button"
                className={`fc-card${flipped ? ' is-flipped' : ''}`}
                onClick={() => setFlipped((value) => !value)}
                aria-label={flipped ? 'اقلب البطاقة للسؤال' : 'اقلب البطاقة للإجابة'}
            >
                <div className="fc-inner">
                    <div className="fc-face fc-front">
                        <small>السؤال</small>
                        <span className="fc-q">{q.q}</span>
                    </div>
                    <div className="fc-face fc-back">
                        <small>الإجابة</small>
                        <span className="fc-a">{answer}</span>
                        {q.why ? <span className="fc-why">{q.why}</span> : null}
                    </div>
                </div>
            </button>

            <div className="fc-actions">
                <button type="button" className="fc-ghost" onClick={() => go(-1)}>
                    اللي قبلها
                </button>
                <button type="button" className="btn" onClick={() => go(1)}>
                    اقلبها وخد اللي بعدها
                </button>
            </div>

            <p className="fc-done" style={{ marginTop: '12px' }}>
                {seen.size === questions.length
                    ? 'شفت البطاقات كلها مرة. لو حاسس إنك مش متأكد من حاجة، ارجع للجزء بتاعها فوق.'
                    : `لسه فاضل ${questions.length - seen.size} بطاقة ما شفتهاش.`}
            </p>
        </div>
    );
}

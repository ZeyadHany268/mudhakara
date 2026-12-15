import React from 'react';
import type { QuizQ } from '../content/types';

export function Quiz({ questions }: { questions: QuizQ[] }) {
    const [answers, setAnswers] = React.useState<Record<number, number>>({});
    const answered = Object.keys(answers).length;
    const correct = Object.entries(answers).filter(([i, choice]) => questions[Number(i)].correct === choice).length;

    return (
        <div className="quiz">
            {questions.map((q, qi) => {
                const picked = answers[qi];
                const done = picked !== undefined;
                return (
                    <div className="quiz-item" key={qi}>
                        <p className="quiz-q">
                            <span className="quiz-n">{qi + 1}</span>
                            <span>{q.q}</span>
                        </p>
                        <div className="quiz-opts">
                            {q.options.map((opt, oi) => {
                                const state = !done ? '' : oi === q.correct ? ' is-right' : oi === picked ? ' is-wrong' : '';
                                return (
                                    <button
                                        key={oi}
                                        type="button"
                                        className={`quiz-opt${state}`}
                                        aria-pressed={picked === oi}
                                        onClick={() =>
                                            setAnswers((prev) => (prev[qi] === undefined ? { ...prev, [qi]: oi } : prev))
                                        }
                                    >
                                        {opt}
                                    </button>
                                );
                            })}
                        </div>
                        {done ? <p className="quiz-why">{q.why}</p> : null}
                    </div>
                );
            })}
            <div className="callout">
                <b>نتيجتك</b>
                {answered === 0
                    ? 'جاوب السؤال اللي تعرفه، وهتلاقي التصحيح والسبب تحته على طول.'
                    : `جاوبت ${answered} من ${questions.length} — صح ${correct}. لو غلطت في حاجة، اقرأ السبب وارجع للجزء اللي فوق.`}
            </div>
            {answered > 0 ? (
                <div>
                    <button type="button" className="btn" onClick={() => setAnswers({})}>
                        جرّب تاني من الأول
                    </button>
                </div>
            ) : null}
            <p className="muted" style={{ fontSize: 'var(--fs-2xs)' }}>
                الإجابات بتتصحح على طول، والدرجة دي مش محفوظة — إنت اللي بتقرر إمتى تخلص.
            </p>
        </div>
    );
}

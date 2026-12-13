import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Lock,
  Lightbulb,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { COURSES, GUIDED_LESSONS } from '../data/lessons';
import AudioButton from './AudioButton';

export default function LessonAcademy({
  langCode,
  activeCourseId = 'kurs-a',
  onSelectCourse,
  onAwardXp,
  completedIds = [],
  markCompleted,
  isPro = false,
  onOpenPaywall,
}) {
  const [openLessonId, setOpenLessonId] = useState(null);
  const [step, setStep] = useState(0); // 0: Phrases, 1: Rule, 2: Quiz
  const [quizAnswers, setQuizAnswers] = useState({});

  const activeCourse = COURSES.find((c) => c.id === activeCourseId) || COURSES[0];
  const courseLessons = GUIDED_LESSONS.filter((l) => l.courseId === activeCourse.id);
  const openLesson = GUIDED_LESSONS.find((l) => l.id === openLessonId);

  const handleOpenLesson = (lesson) => {
    if (!lesson.free && !isPro) {
      onOpenPaywall?.();
      return;
    }
    setOpenLessonId(lesson.id);
    setStep(0);
    setQuizAnswers({});
  };

  const handleCompleteLesson = (lesson) => {
    if (!completedIds.includes(lesson.id)) {
      markCompleted?.(lesson.id);
      onAwardXp?.(25);
    }
    const idx = courseLessons.findIndex((l) => l.id === lesson.id);
    const next = courseLessons[idx + 1];
    if (next && (next.free || isPro)) {
      setOpenLessonId(next.id);
      setStep(0);
      setQuizAnswers({});
    } else {
      setOpenLessonId(null);
    }
  };

  // Focused 3-Step Guided Lesson Player (Clean, 1 Objective per Screen)
  if (openLesson) {
    const allQuizCorrect = openLesson.quiz.every(
      (q, idx) => quizAnswers[`${openLesson.id}-q${idx}`] === q.correctIndex
    );

    return (
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setOpenLessonId(null)}
          >
            <ArrowLeft size={15} /> All {activeCourse.code} Lessons
          </button>
          <span className="tag tag-amber">
            {activeCourse.code} • Lesson {openLesson.number} / {courseLessons.length}
          </span>
        </div>

        {/* Clean 3-Step Indicator */}
        <div className="progress-track progress-track-light" style={{ marginBottom: '14px' }}>
          <div
            className="progress-fill progress-fill-green"
            style={{ width: `${Math.round(((step + 1) / 3) * 100)}%` }}
          />
        </div>

        <h2 style={{ margin: '0 0 4px', fontSize: '20px', color: 'var(--navy)' }}>
          {openLesson.title}
        </h2>
        <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '16px' }}>
          Step {step + 1} of 3 •{' '}
          {step === 0 ? 'Listen & Learn Phrases' : step === 1 ? '1-Minute SFI Rule' : 'Quick Check (+25 XP)'}
        </div>

        {/* STEP 1: KEY PHRASES WITH STUDIO SWEDISH AUDIO */}
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {openLesson.phrases.map((p) => (
              <div
                key={p.sv}
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  border: '1px solid var(--border)',
                  background: '#fcfbf8',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <div style={{ fontSize: '17px', fontWeight: 800, color: 'var(--navy)' }} dir="ltr">
                  {p.sv}
                </div>
                <div style={{ fontSize: '13.5px', color: 'var(--text-muted)' }}>
                  {p.en}
                </div>
                <AudioButton text={p.sv} langCode={langCode} compact />
              </div>
            ))}

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '6px' }}>
              <button type="button" className="btn btn-primary" onClick={() => setStep(1)}>
                <span>Next: 1-Min Rule</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: 1-MINUTE GRAMMAR / CULTURE SPOTLIGHT */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ padding: '18px', borderRadius: '16px', background: 'var(--navy-soft)', border: '1px solid #bfd4e6' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--navy)', fontWeight: 800, fontSize: '16px', marginBottom: '8px' }}>
                <Lightbulb size={18} color="var(--amber)" />
                <span>{openLesson.ruleTitle}</span>
              </div>
              <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.6 }}>
                {openLesson.ruleText}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setStep(0)}>
                Back to Phrases
              </button>
              <button type="button" className="btn btn-primary" onClick={() => setStep(2)}>
                <span>Next: Quick Quiz</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: QUICK PRACTICE QUIZ */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {openLesson.quiz.map((q, qIdx) => {
              const key = `${openLesson.id}-q${qIdx}`;
              const picked = quizAnswers[key];
              const answered = picked !== undefined;
              return (
                <div key={key} style={{ padding: '14px', borderRadius: '14px', background: '#fcfbf8', border: '1px solid var(--border)' }}>
                  <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '10px' }}>
                    {qIdx + 1}. {q.prompt}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {q.options.map((opt, oIdx) => {
                      let cls = 'option-btn';
                      if (answered) {
                        if (oIdx === q.correctIndex) cls += ' correct';
                        else if (oIdx === picked) cls += ' wrong';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          className={cls}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [key]: oIdx }))}
                        >
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
                Review Rule
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!allQuizCorrect}
                onClick={() => handleCompleteLesson(openLesson)}
              >
                <CheckCircle2 size={16} />
                <span>
                  {completedIds.includes(openLesson.id)
                    ? 'Next Lesson →'
                    : allQuizCorrect
                      ? 'Complete Lesson (+25 XP)'
                      : 'Answer both correctly to finish'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Course Map View (Clean 4 Courses x 8 Lessons = 32 Lessons)
  const completedAllCount = GUIDED_LESSONS.filter((l) => completedIds.includes(l.id)).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Course A / B / C / D Picker */}
      <div className="card" style={{ padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen size={20} color="var(--navy)" />
            <h2 style={{ margin: 0, fontSize: '18.5px', color: 'var(--navy)' }}>
              SFI Curriculum A → D ({GUIDED_LESSONS.length} Lessons)
            </h2>
          </div>
          <span className="tag tag-green">
            <Sparkles size={13} /> {completedAllCount} / {GUIDED_LESSONS.length} Complete
          </span>
        </div>

        <div className="course-grid">
          {COURSES.map((course) => {
            const lessonsInCourse = GUIDED_LESSONS.filter((l) => l.courseId === course.id);
            const doneCount = lessonsInCourse.filter((l) => completedIds.includes(l.id)).length;
            const active = course.id === activeCourse.id;
            return (
              <button
                key={course.id}
                type="button"
                className={`course-pill ${active ? 'active' : ''}`}
                onClick={() => onSelectCourse?.(course)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                  <span className="course-badge">Kurs {course.code}</span>
                  <span style={{ fontSize: '12px', fontWeight: 700, opacity: 0.85 }}>
                    {doneCount}/{lessonsInCourse.length}
                  </span>
                </div>
                <strong style={{ fontSize: '14px', textAlign: 'start' }}>{course.level}</strong>
              </button>
            );
          })}
        </div>

        <p style={{ margin: '10px 0 0', fontSize: '13.5px', color: 'var(--text-muted)' }}>
          <strong>{activeCourse.title}:</strong> {activeCourse.subtitle}
        </p>
      </div>

      {/* Clean Numbered Lesson Grid for Selected Course */}
      <div className="grid-2">
        {courseLessons.map((lesson) => {
          const done = completedIds.includes(lesson.id);
          const locked = !lesson.free && !isPro;
          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => handleOpenLesson(lesson)}
              className="lesson-card"
              style={{
                borderColor: done ? '#9ed9ba' : 'var(--border)',
                background: done ? '#f5fcf8' : '#ffffff',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '6px' }}>
                <span className={`tag ${done ? 'tag-green' : locked ? 'tag-amber' : ''}`}>
                  {locked ? <Lock size={12} /> : <Volume2 size={12} />}
                  <span>Lesson {lesson.number} • {lesson.topic}</span>
                </span>
                {done && <CheckCircle2 size={17} color="var(--green)" />}
              </div>
              <div style={{ fontWeight: 800, fontSize: '15.5px', color: 'var(--navy)', textAlign: 'start' }}>
                {lesson.title}
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '4px', textAlign: 'start' }}>
                {lesson.phrases.length} Swedish phrases + rule + quiz
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { useState } from "react";
import "../styles/interview.css";

const Interview = ({ report }) => {
  const [activeSection, setActiveSection] = useState("technical");

  const technicalQuestions = report?.technicalQuestions ?? [];
  const behavioralQuestions = report?.behavioralQuestions ?? [];
  const skillGaps = report?.skillGaps ?? [];

  const score = Math.max(0, Math.min(100, Number(report?.matchScore) || 0));

  const navItems = [
    { id: "technical", label: "Technical Questions", icon: "⌘" },
    { id: "behavioral", label: "Behavioral Questions", icon: "▤" },
    { id: "roadmap", label: "Preparation Roadmap", icon: "↗" },
  ];
  const sectionContent = {
    technical: {
      title: "Technical Questions",
      count: technicalQuestions.length,
      content: (
        <QuestionList questions={technicalQuestions} prefix="technical" />
      ),
    },
    behavioral: {
      title: "Behavioral Questions",
      count: behavioralQuestions.length,
      content: (
        <QuestionList questions={behavioralQuestions} prefix="behavioral" />
      ),
    },
    roadmap: {
      title: "Preparation Roadmap",
      count: `${(report.preparationPlan ?? []).length} days`,
      content: <Roadmap days={report.preparationPlan ?? []} />,
    },
  };

  const active = sectionContent[activeSection];
  return (
    <main className="interview-page">
      <header className="interview-topbar">
        <div className="interview-brand">
          <span className="brand-mark">I</span>
          <span>
            Interview<span className="brand-highlight">IQ</span>
          </span>
        </div>
        <div className="candidate-summary">
          <div className="candidate-avatar">
            {(report.candidateName || "C").charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{report.candidateName || "Candidate"}</strong>
            <span>{report.targetRole || "Interview report"}</span>
          </div>
        </div>
      </header>

      <div className="interview-layout">
        <aside className="interview-sidebar">
          <span className="sidebar-caption">REPORT SECTIONS</span>
          <nav aria-label="Interview report sections">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`interview-nav-item ${activeSection === item.id ? "active" : ""}`}
                onClick={() => setActiveSection(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <div className="sidebar-note">
            <span className="sidebar-note-icon">✦</span>
            <strong>Preparation tip</strong>
            <p>
              Practice explaining your reasoning, not just memorizing answers.
            </p>
          </div>
        </aside>

        <section className="interview-main-content">
          <div className="content-heading">
            <div>
              <span className="eyebrow">YOUR INTERVIEW REPORT</span>
              <h1>{active.title}</h1>
            </div>
            <span className="content-count">{active.count}</span>
          </div>
          {active.content}
        </section>

        <aside className="interview-insights">
          <section className="score-panel">
            <span className="sidebar-caption">JOB MATCH SCORE</span>
            <div
              className="score-ring"
              style={{ "--score-angle": `${score * 3.6}deg` }}
              role="img"
              aria-label={`Match score: ${score} out of 100`}
            >
              <div className="score-ring-inner">
                <strong>{score}</strong>
                <span>/ 100</span>
              </div>
            </div>
            <p className="score-description">
              {score >= 80
                ? "Strong match for this role"
                : score >= 60
                  ? "Good potential for this role"
                  : "More preparation recommended"}
            </p>
          </section>

          <section className="skill-gap-panel">
            <span className="sidebar-caption">SKILL GAPS</span>
            {skillGaps.length ? (
              <ul className="skill-gap-list">
                {skillGaps.map((gap, index) => (
                  <li
                    className={`skill-gap-item severity-${gap.severity}`}
                    key={`${gap.skill}-${index}`}
                  >
                    <span>{gap.skill}</span>
                    <small>{gap.severity} priority</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="empty-insight">No skill gaps were provided.</p>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
};

export default Interview;

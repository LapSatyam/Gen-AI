import { useState } from "react";
import "../styles/interview.css";
import { useInterview } from "../hooks/useInterview";

const Interview = () => {
  const { report, loading, error } = useInterview();

  const [activeSection, setActiveSection] = useState("technical");

  if (loading) return <main className="interview-page">Loading...</main>;
  if (error) return <main className="interview-page">{error}</main>;
  if (!report) return <main className="interview-page">No report found.</main>;

  const technicalQuestions = report.technicalQuestions ?? [];
  const behavioralQuestions = report.behavioralQuestions ?? [];
  const skillGaps = report.skillGaps ?? [];
  const preparationPlan = report.preparationPlan ?? [];

  const navItems = [
    { id: "technical", label: "Technical Questions" },
    { id: "behavioral", label: "Behavioral Questions" },
    { id: "roadmap", label: "Preparation Roadmap" },
  ];

  return (
    <main className="interview-page">

      {/* Header */}
      <header className="interview-topbar">
        <div className="interview-brand">
          Interview<span>IQ</span>
        </div>

        <div className="candidate-summary">
          <strong>{report.candidateName}</strong>
          <span>{report.targetRole}</span>
        </div>
      </header>

      <div className="interview-layout">

        {/* Left Sidebar */}
        <aside className="interview-sidebar">
          <h3>REPORT SECTIONS</h3>

          <nav>
            {navItems.map((item) => (
              <button
                key={item.id}
                className={activeSection === item.id ? "active" : ""}
                onClick={() => setActiveSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <section className="interview-content">
          <h1>
            {navItems.find((item) => item.id === activeSection)?.label}
          </h1>

          {activeSection === "technical" &&
            technicalQuestions.map((item, index) => (
              <article className="question-card" key={index}>
                <h3>{item.question}</h3>
                <p>{item.intention}</p>
                <p>{item.answer}</p>
              </article>
            ))}

          {activeSection === "behavioral" &&
            behavioralQuestions.map((item, index) => (
              <article className="question-card" key={index}>
                <h3>{item.question}</h3>
                <p>{item.intention}</p>
                <p>{item.answer}</p>
              </article>
            ))}

          {activeSection === "roadmap" &&
            preparationPlan.map((day, index) => (
              <article className="roadmap-card" key={index}>
                <h3>Day {day.day}: {day.focus}</h3>

                <ul>
                  {day.tasks?.map((task, i) => (
                    <li key={i}>{task}</li>
                  ))}
                </ul>
              </article>
            ))}
        </section>

        {/* Right Sidebar */}
        <aside className="interview-insights">

          <section className="score-panel">
            <h3>JOB MATCH SCORE</h3>
            <h1>{report.matchScore}%</h1>
          </section>

          <section className="skill-gap-panel">
            <h3>SKILL GAPS</h3>

            {skillGaps.map((gap, index) => (
              <div className="skill-item" key={index}>
                <span>{gap.skill}</span>
                <small>{gap.severity}</small>
              </div>
            ))}
          </section>

        </aside>

      </div>
    </main>
  );
};

export default Interview;
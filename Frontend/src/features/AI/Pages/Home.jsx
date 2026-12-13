import { useRef, useState } from "react";
import "../styles/home.css";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router";

const Home = () => {
  const navigate = useNavigate();

  const [selfDescription, setSelfDescription] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [resume, setResume] = useState(null);

  const resumeInputRef = useRef();

  const { loading, generateReport } = useInterview();

  const handleGenerateReport = async (e) => {
    e.preventDefault();

    const resumeFile = resumeInputRef.current.files[0];
    const data = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });

    navigate(`/interview/${data._id}`);
  };

  if (loading) {
    return (
      <main>
        <h1>Loading your Interview plan...</h1>
      </main>
    );
  }

  return (
    <main className="home-container">
      <section className="home-header">
        <span className="header-badge">AI POWERED INTERVIEW PREPARATION</span>

        <h1>
          Prepare Smarter.
          <span> Interview Better.</span>
        </h1>

        <p>
          Upload your resume, share the job description, and let AI create a
          personalized interview report to help you prepare.
        </p>
      </section>

      <form id="main" onSubmit={handleGenerateReport}>
        {/* Resume Upload */}
        <div className="upload-section">
          <div className="section-heading">
            <div>
              <h2>Upload Your Resume</h2>
              <p>Start by sharing your professional experience.</p>
            </div>
            <span className="step-number">01</span>
          </div>

          <label className="upload-area" htmlFor="resume">
            <div className="upload-icon">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 16V4" />
                <path d="m7 9 5-5 5 5" />
                <path d="M20 16.5v3a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5v-3" />
              </svg>
            </div>

            <div className="upload-content">
              <h3>{resume ? resume.name : "Click to upload your resume"}</h3>
              <p>PDF format only - Maximum file size 5 MB</p>
            </div>

            <input
              ref={resumeInputRef}
              type="file"
              name="resume"
              id="resume"
              accept=".pdf,application/pdf"
              className="sr-only"
              onChange={({ target }) => {
                setResume(target.files[0]);
              }}
            />
          </label>
        </div>

        {/* Description Section */}
        <div className="description-grid">
          {/* Job Description */}
          <div className="input-card">
            <div className="section-heading">
              <div>
                <h2>Job Description</h2>
                <p>What position are you applying for?</p>
              </div>
              <span className="step-number">02</span>
            </div>

            <textarea
              onChange={({ target }) => setJobDescription(target.value)}
              value={jobDescription}
              rows={9}
              required
              minLength={20}
              name="jobDescription"
              id="jobDescription"
              placeholder="Paste the job description here. Include the role, responsibilities, required skills, qualifications, and experience..."
            />

            <span className="character-count">
              {jobDescription.length} characters
            </span>
          </div>

          {/* Self Description */}
          <div className="input-card">
            <div className="section-heading">
              <div>
                <h2>About Yourself</h2>
                <p>Tell us about your background and skills.</p>
              </div>
              <span className="step-number">03</span>
            </div>

            <textarea
              onChange={({ target }) => setSelfDescription(target.value)}
              value={selfDescription}
              rows={9}
              required
              minLength={20}
              name="selfDescription"
              id="selfDescription"
              placeholder="Describe your background, technical skills, projects, experience, achievements, and career goals..."
            />

            <span className="character-count">
              {selfDescription.length} characters
            </span>
          </div>
        </div>

        {/* Generate Button */}
        <div className="submit-section">
          <div className="submit-info">
            <span className="info-dot"></span>
            Your information is used to generate a personalized report.
          </div>

          <button type="submit" id="generate-btn">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 9H8" />
              <path d="M12.536 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8" />
              <path d="M13.5 17H8" />
              <path d="M15 8a1 1 0 0 1-1-1V2a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8z" />
              <path d="M16 13H8" />
              <path d="M18 22v-4" />
              <path d="M20 20h-4" />
              <path d="M20 8v1.127" />
              <path d="M21 13v2" />
              <path d="M22 14h-2" />
            </svg>
            Generate Interview Report
            <span className="button-arrow">→</span>
          </button>
        </div>
      </form>
    </main>
  );
};

export default Home;

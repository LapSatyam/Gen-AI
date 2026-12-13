import { useContext } from "react";
import {
  getAllInterviewReport,
  generateInterviewReport,
  getInterviewReportbyId,
} from "../Services/interview.api";
import { InterviewContext } from "../interview.context";

export const useInterview = () => {
  const context = useContext(InterviewContext);

  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const { loading, setLoading, report, setReport, reports, setReports } =
    context;

  const generateReport = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }) => {
    setLoading(true);
    try {
      const { interviewReport } = await generateInterviewReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });

      setReport(interviewReport);
      
      return interviewReport;
    } catch (err) {
      console.error("can't get interview report in useinterview.js", err);
    } finally {
      setLoading(false);

      
    }
  };

  const getReportbyId = async (interviewId) => {
    setLoading(true);
    try {
      const { interviewReport } = await getInterviewReportbyId(interviewId);
      setReport(interviewReport);

      return interviewReport;
    } catch (err) {
      console.error("can't get interview report in useinterview.js", err);
    } finally {
      setLoading(false);
    }
  };

  const getAllReports = async () => {
    setLoading(true);

    try {
      const { interviewReports } = await getAllInterviewReport();
      setReports(interviewReports);

      return interviewReports;
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    report,
    reports,
    generateReport,
    getReportbyId,
    getAllReports,
  };
};

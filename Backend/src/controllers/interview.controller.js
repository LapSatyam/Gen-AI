import { PDFParse } from "pdf-parse";
import generateInterviewReport from "../services/ai.service.js";
import interviewReportModel from "../models/interviewReport.model.js";

/**
 * @description Controller to generate interview report based on user self description, resume and job description
 */
export async function generateInterviewReportController(req, res) {
  const resumeContent = await new PDFParse(
    Uint8Array.from(req.file.buffer),
  ).getText();

  const { selfDescription, jobDescription } = req.body;

  const interviewReportByAi = await generateInterviewReport({
    resume: resumeContent.text,
    selfDescription,
    jobDescription,
  });

  const interviewReport = await interviewReportModel.create({
    ...interviewReportByAi,
    jobDescription,
    resume: resumeContent.text,
    selfDescription,
    user: req.user.id,
  });

  return res.status(201).json({
    message: "Interview report generated successfully",
    interviewReport,
  });
}

export async function getInterviewReportbyIdController(req, res) {
  const { interviewId } = req.params;

  const interviewReport = await interviewReportModel.findOne({
    _id: interviewId,
    user: req.user.id,
  });

  if (!interviewReport) {
    return res.status(404).json({
      message: "Interview report not found.",
    });
  }

  return res.status(200).json({
    message: "Interview report fetched successfully",
    interviewReport,
  });
}

export async function getAllInterviewReportController(req, res) {
  const interviewReports = await interviewReportModel
    .find({
      user: req.user.id,
    })
    .sort({ createdAt: -1 })
    .select(
      "-resume -targetRole -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan",
    );

  if (!interviewReports) {
    return res.status(404).json({
      message: "failed to find all reports",
    });
  }

  return res.status(200).json({
    message: "All interview reports fetched successfully",
    interviewReports,
  });
}

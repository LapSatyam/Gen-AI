import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
  generateInterviewReportController,
  getInterviewReportbyIdController,
  getAllInterviewReportController,
} from "../controllers/interview.controller.js";
import { upload } from "../middlewares/file.middleware.js";

const interviewRouter = Router();

/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description, resume pdf and job description
 * @access Private
 */
interviewRouter.post(
  "/",
  authMiddleware,
  upload.single("resume"),
  generateInterviewReportController,
);

/**
 * @route GET /api/interview/report/:interviewId
 * @description get interview report by interview id
 * @access Private
 */
interviewRouter.get(
  "/report/:interviewId",
  authMiddleware,
  getInterviewReportbyIdController,
);

/**
 * @route GET /api/interview/
 * @description get all interview reports of logged in user
 * @access Private
 */
interviewRouter.get("/", authMiddleware, getAllInterviewReportController);

export default interviewRouter;

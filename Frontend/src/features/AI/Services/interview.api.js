import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

/**
 * @description Service to generate report based on user self description, resume and job description.
 */
export const generateInterviewReport = async ({
  jobDescription,
  selfDescription,
  resumeFile,
}) => {
  const formData = new FormData();
  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resume", resumeFile);

  const { data } = await api.post("/api/interview/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

/**
 * @description Service to get interview report by interview report by interviewId.
 */
export const getInterviewReportbyId = async (interviewId) => {
  const { data } = await api.get(`/api/interview/report/${interviewId}`);

  return data;
};

/**
 * @description Service to get all interview reports of logged in user.
 */
export const getAllInterviewReport = async () => {
  const { data } = await api.get("/api/interview/");

  return data;
};

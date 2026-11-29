import { Router } from "express";
import { restrictToAdmin } from "../controllers/accountController";
import { viewExamResults } from "../controllers/adminDashboard";
import {
  createExamination,
  deleteExamination,
  fetchQuestions,
  getExamTranscript,
  saveResponses,
  toggleActivation,
  updateDuration,
  viewActiveExamination,
  viewActiveExaminationByTeacher,
  viewExamination,
  viewExaminations,
  viewExamQuestions,
  viewResults,
} from "../controllers/examinationController";
import { authenticateToken } from "../controllers/jwtController";

const examinationRouter = Router();

examinationRouter
  .post("/create", authenticateToken, restrictToAdmin, createExamination)
  .get("/view", viewExaminations)
  .get("/delete", authenticateToken, restrictToAdmin, deleteExamination)
  .get(
    "/toggleexamination",
    authenticateToken,
    restrictToAdmin,
    toggleActivation,
  )
  .get("/viewactiveexamination", authenticateToken, viewActiveExamination)
  .get(
    "/viewactiveexaminationteacher",
    authenticateToken,
    viewActiveExaminationByTeacher,
  )
  .get("/viewexamquestions", authenticateToken, viewExamQuestions)

  .get("/viewexamination", authenticateToken, viewExamination)
  .get("/results", authenticateToken, viewResults)
  .patch("/updateduration", authenticateToken, restrictToAdmin, updateDuration)
  .get(
    "/toggleactivation",
    authenticateToken,
    restrictToAdmin,
    toggleActivation,
  )

  .get("/fetchquestions", authenticateToken, fetchQuestions)
  .post("/saveresponses", authenticateToken, saveResponses)
  .get("/examtranscript", authenticateToken, getExamTranscript)

  .get("/examinationresults", authenticateToken, viewExamResults);

export { examinationRouter };

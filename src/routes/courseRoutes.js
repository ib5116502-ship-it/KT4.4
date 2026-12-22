import { Router } from "express";
import CourseController from "../controllers/CourseController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/courses", CourseController.GetAll);
router.get("/courses/:id", CourseController.GetOne);
router.post("/courses", auth.authUser, CourseController.Create);
router.patch("/courses/:id", auth.authUser, CourseController.Update);
router.delete("/courses/:id", auth.authUser, CourseController.Delete);

export default router;
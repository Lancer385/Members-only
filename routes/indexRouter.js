import { Router } from "express";
import {
  indexGet,
  joinGet,
  joinPost,
  logoutGet,
  signupGet,
  signupPost,
} from "../controllers/indexController.js";
import {
  joinClubValidation,
  signupValidation,
} from "../middlewares/validatorMiddleware.js";

const router = Router();

router.get("/", indexGet);
router.get("/sign-up", signupGet);

router.post("/sign-up", signupValidation, signupPost);

router.get("/log-out", logoutGet);
router.get("/join", joinGet);
router.post("/join", joinClubValidation, joinPost);
export default router;

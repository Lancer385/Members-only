import { Router } from "express";
import {
  deletePostGet,
  deletePostPost,
  indexGet,
  joinGet,
  joinPost,
  loginGet,
  logoutGet,
  newPostGet,
  newPostPost,
  signupGet,
  signupPost,
} from "../controllers/indexController.js";
import {
  joinClubValidation,
  signupValidation,
} from "../middlewares/validatorMiddleware.js";
import {
  checkAuthentication,
  checkAuthorization,
} from "../middlewares/authCheck.js";
import passport from "passport";

const router = Router();

router.get("/", indexGet);
router.get("/sign-up", signupGet);

router.post("/sign-up", signupValidation, signupPost);
router.get("/log-in", loginGet);
router.post(
  "/log-in",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/log-in",
    failureMessage: true,
  }),
);
router.get("/log-out", logoutGet);
router.get("/join", checkAuthentication, joinGet);
router.post("/join", checkAuthentication, joinClubValidation, joinPost);
router.get("/new-post", checkAuthentication, newPostGet);
router.post("/new-post", checkAuthentication, newPostPost);
router.get(
  "/delete/:id",
  checkAuthentication,
  checkAuthorization,
  deletePostGet,
);
router.post(
  "/delete/:id",
  checkAuthentication,
  checkAuthorization,
  deletePostPost,
);
export default router;

import CustomError from "../utils/customError.js";

export function checkAuthentication(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  throw new CustomError("You need to log in in order to do that", 401);
}

export function checkAuthorization(req, res, next) {
  if (req.user.is_admin) {
    return next();
  }
  throw new CustomError("You are authorized to do that :/", 403);
}

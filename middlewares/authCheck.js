export async function checkAuthentication(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).render("log-in", { errors: [{ msg: "You need to log in" }] });
}

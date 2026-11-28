import { hash } from "bcryptjs";
import { signupUser, getPosts } from "../db/queries.js";

async function indexGet(req, res) {
  const messages = req.session.messages || [];
  const posts = await getPosts();
  req.session.messages = [];
  res.render("index", { user: req.user, posts: posts, error: messages });
}

async function signupGet(req, res) {
  res.render("sign-up");
}

async function signupPost(req, res, next) {
  const hashedPassword = await hash(req.body.password, 10);
  try {
    await signupUser(
      req.body.first_name,
      req.body.last_name,
      req.body.username,
      hashedPassword,
    );
    res.redirect("/");
  } catch (err) {
    return next(err);
  }
}

async function logoutGet(req, res, next) {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
}
export { indexGet, signupGet, signupPost, logoutGet };

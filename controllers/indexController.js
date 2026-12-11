import { hash } from "bcryptjs";
import {
  signupUser,
  getPosts,
  updateUserCondition,
  newPost,
  deletePost,
} from "../db/queries.js";
import { formatRelative } from "date-fns";
async function indexGet(req, res) {
  const posts = await getPosts();
  const postsWithParsedDate = posts.map((post) => ({
    ...post,
    published_display: formatRelative(post.published_date, new Date()),
  }));
  req.session.messages = [];
  res.render("index", { user: req.user, posts: postsWithParsedDate });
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
async function loginGet(req, res) {
  const messages = req.session.messages || [];
  res.render("log-in", { errorMessage: messages });
}

async function joinGet(req, res) {
  res.render("joinClub");
}

async function joinPost(req, res) {
  await updateUserCondition(`${req.user.user_id}`, "is_member", true);
  req.joinStatus = "You are now offically one of the cool guys";
  res.redirect("/");
}

async function newPostGet(req, res) {
  res.render("createPost");
}

async function newPostPost(req, res) {
  await newPost(req.body.title, req.body.text, `${req.user.user_id}`);
  res.redirect("/");
}
async function deletePostGet(req, res) {
  res.render("confirmDelete", { post_id: req.params.id });
}
async function deletePostPost(req, res) {
  await deletePost(req.params.id);
  res.redirect("/");
}
export {
  indexGet,
  signupGet,
  signupPost,
  loginGet,
  logoutGet,
  joinGet,
  joinPost,
  newPostGet,
  newPostPost,
  deletePostGet,
  deletePostPost,
};

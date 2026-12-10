import "dotenv/config";
import express from "express";
import { join } from "node:path";
import path from "path";
import { fileURLToPath } from "url";
import session from "express-session";
import passport from "passport";
import indexRouter from "./routes/indexRouter.js";
import "./utils/passport.js";
import sessionConfigs from "./utils/session.js";
import CustomError from "./utils/customError.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 8000;
const assetsPath = join(__dirname, "public");
const viewsPath = join(__dirname, "views");

if (process.env.NODE_ENV !== "production") {
  const { default: livereload } = await import("livereload");
  const { default: connectLiveReload } = await import("connect-livereload");

  const liveReloadServer = livereload.createServer({
    exts: ["css", "js", "ejs"],
  });
  liveReloadServer.watch([assetsPath, viewsPath]);
  app.use(connectLiveReload());
}

app.set("views", viewsPath);
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static("public"));
app.use(session(sessionConfigs));
app.use(passport.session());

app.use("/", indexRouter);
/* eslint-disable-next-line no-unused-vars */
app.use((req, res) => {
  throw new CustomError("Page not found", 404);
});
/* eslint-disable-next-line no-unused-vars */
app.use((err, req, res, next) => {
  if (err.code === "42P01") {
    res.status(500).render("error", {
      error: {
        code: 500,
        msg: "Failed to Connect to or find the database",
      },
    });
  } else {
    res.status(err.statusCode || 500).render("error", {
      error: {
        code: err.statusCode,
        msg: err.message,
      },
    });
  }
});

app.listen(PORT, () => {
  console.log(`listening to port: ${PORT}`);
  console.log(`go to : http://localhost:${PORT}/`);
});

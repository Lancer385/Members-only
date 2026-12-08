import pool from "./pool.js";

async function getUserByID(ID) {
  const user = (
    await pool.query("SELECT * FROM users WHERE user_id = $1;", [ID])
  ).rows[0];
  return user;
}

async function getUserByUsername(username) {
  const user = (
    await pool.query("SELECT * FROM users WHERE LOWER(username) = $1;", [
      username,
    ])
  ).rows[0];
  return user;
}

async function signupUser(first_name, last_name, user_name, password) {
  await pool.query(
    "INSERT INTO users (first_name, last_name, username, password) VALUES ($1, $2, $3, $4);",
    [first_name, last_name, user_name, password],
  );
}

// can be used to either give use a membership/adminstration or remove them by giving the condition true/false
async function updateUserCondition(role, condition) {
  await pool.query(
    `
    UPDATE users
    SET ${role} = $1;
    `,
    [condition],
  );
}

async function getPosts() {
  const posts = await pool.query(
    "SELECT posts.post_id, users.username AS author, posts.title, to_json(posts.published_date) AS published_date, posts.post FROM posts JOIN users ON users.user_id = posts.author_id;",
  );
  return posts.rows;
}
export {
  getUserByID,
  getUserByUsername,
  signupUser,
  getPosts,
  updateUserCondition,
};

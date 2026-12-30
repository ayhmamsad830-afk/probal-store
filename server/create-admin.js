const bcrypt = require("bcryptjs");
const { db, now } = require("./db");

const username = String(process.env.PROBAL_ADMIN_USERNAME || "").trim().toLowerCase();
const password = String(process.env.PROBAL_ADMIN_PASSWORD || "");
if (!/^[a-z0-9._@-]{3,100}$/.test(username)) {
  console.error("Set PROBAL_ADMIN_USERNAME to a 3–100 character username or email.");
  process.exit(1);
}
if (password.length < 14 || password.length > 200) {
  console.error("Set PROBAL_ADMIN_PASSWORD to a password between 14 and 200 characters.");
  process.exit(1);
}
if (db.prepare("SELECT 1 FROM admins WHERE username=?").get(username)) {
  console.error("That administrator already exists. Use a new username or change the password through an administrator account.");
  process.exit(1);
}
const passwordHash = bcrypt.hashSync(password, 12);
const result = db.prepare("INSERT INTO admins(username,password_hash,role,created_at) VALUES(?,?,'admin',?)").run(username, passwordHash, now());
console.log(`Created administrator '${username}' (id ${result.lastInsertRowid}). The password was not stored in plain text.`);
db.close();

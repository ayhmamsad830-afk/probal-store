// Serverless entry for Vercel.
// NOTE: The current database layer uses better-sqlite3 (native module),
// which is NOT supported on Vercel's serverless runtime.
// Before this file can be used, replace the SQLite adapter in server/db.js
// with a PostgreSQL adapter (see DEPLOYMENT.md).
// After the migration, this file should export the Express app:
//
// const app = require("../server/index.js");
// module.exports = app;

module.exports = function handler() {
  return new Response("PROBAL store is not deployed on Vercel yet. See DEPLOYMENT.md.");
};
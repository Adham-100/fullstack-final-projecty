const app = require("../backend");

module.exports = (req, res) => {
  const requestUrl = new URL(req.url, "http://localhost");
  const originalPath = requestUrl.searchParams.get("__path");
  if (originalPath) {
    requestUrl.searchParams.delete("__path");
    req.url = originalPath + requestUrl.search;
  }
  app(req, res);
};

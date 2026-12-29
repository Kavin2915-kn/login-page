// Uses local FastAPI in development.
// Set API_URL to your deployed Render backend URL before deploying to Vercel.
(function () {
  const isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.protocol === "file:";

  window.AUTHFLOW_CONFIG = {
    API_URL: isLocal ? "http://127.0.0.1:8000" : "",
  };
})();

// Uses local FastAPI in development and Render backend in production.
(function () {
  const isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.protocol === "file:";

  window.AUTHFLOW_CONFIG = {
    API_URL: isLocal
      ? "http://127.0.0.1:8000"
      : "https://login-page-u8yj.onrender.com",
  };
})();

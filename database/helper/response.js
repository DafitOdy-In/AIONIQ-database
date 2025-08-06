exports.sendResponse = (res, result) => {
  if (result?.error) {
    res.status(result.statusCode || 400).json({
      status: false,
      message: result.message || "Terjadi kesalahan",
      error: result.error
    });
  } else {
    res.status(result.statusCode || 200).json({
      status: true,
      message: result.message || "Berhasil",
      data: result.data || null
    });
  }
};

// Global Express error handler (optional)
exports.errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: false,
    message: "Terjadi kesalahan server",
    error: err.message
  });
};

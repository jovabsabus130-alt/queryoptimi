// Request timing middleware
const timingMiddleware = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    const method = req.method;
    const url = req.originalUrl;

    console.log(`${method} ${url} - ${duration}ms`);

    if (duration > 1000) {
      console.log(`🐌 SLOW REQUEST: ${method} ${url} - ${duration}ms`);
    }
  });

  next();
};

export default timingMiddleware;
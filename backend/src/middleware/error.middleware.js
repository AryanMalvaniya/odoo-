export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  
  console.error(`[Error] ${err.message}`);
  if (process.env.NODE_ENV === 'development') {
    console.error(err.stack);
  }

  res.status(statusCode).json({
    error: true,
    message: err.message,
    code: statusCode,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

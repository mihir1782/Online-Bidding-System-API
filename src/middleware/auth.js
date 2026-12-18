import jwt from 'jsonwebtoken';
const JWT_SECRET = process.env.JWT_SECRET

// Verify the JWT and attach the authenticated user to the request
export function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    const error = new Error('Authentication required');
    error.status = 401;
    return next(error);
  }

  const token = authHeader.split(' ')[1];

  try {
    const user = jwt.verify(token, JWT_SECRET);
    req.user = user;
    next();
  } catch (error) {
    const authError = new Error('Invalid or expired token');
    authError.status = 401;
    next(authError);
  }
};

// Check whether the authenticated user has ADMIN privileges
export function authorizeAdmin(req, res, next) {
  if (!req.user) {
    const error = new Error('Authentication required');
    error.status = 401;
    return next(error);
  }

  if (req.user.role !== 'ADMIN') {
    const error = new Error('Admin access required');
    error.status = 403;
    return next(error);
  }

  return next();
}




import jwt, { Secret, SignOptions } from 'jsonwebtoken';

const generateToken = (userId: any): string => {
  const secret: Secret = process.env.JWT_SECRET || 'default_secret';
  const options: SignOptions = {
    expiresIn: '30d'
  };
  return jwt.sign({ userId }, secret, options);
};

export default generateToken;

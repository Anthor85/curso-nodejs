import jwt from "jsonwebtoken";
import { envs } from "./envs";

export const jwtAdapter = {
  generateToken: (
    payload: object,
    seed: string,
    duration: jwt.SignOptions["expiresIn"] = "2h",
  ): Promise<string | null> => {
    return new Promise((resolve) => {
      jwt.sign(payload, seed, { expiresIn: duration }, (err, token) => {
        if (err || !token) return resolve(null);
        resolve(token);
      });
    });
  },

  validateToken: <T>(token: string): Promise<T | null> => {
    return new Promise((resolve) => {
      jwt.verify(token, envs.JWT_SEED, (err, decoded) => {
        if (err) return resolve(null);
        resolve(decoded as T);
      });
    });
  },
};

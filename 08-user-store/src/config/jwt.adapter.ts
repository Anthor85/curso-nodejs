import jwt from "jsonwebtoken";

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

  validateToken: (token: string) => {
    throw new Error('Not implemented');
    const payload = "";
    return payload;
  },
};

import { Request, Response } from "express";
import { CustomError, RegisterUserDTO } from "../../domain";
import { AuthService } from "../services/auth.service";
import { LoginUserDTO } from "../../domain/dtos/auth/login-user.dto";

export class AuthController {
  constructor(public readonly authService: AuthService) {}

  private handleError = (error: unknown, res: Response) => {
    if (error instanceof CustomError) {
      return res.status(error.statusCode).json({ error: error.message });
    }

    console.error(`${error}`);
    return res.status(500).json({ error: "Internal server error" });
  };

  registerUser = (req: Request, res: Response) => {
    const [error, registerUserDTO] = RegisterUserDTO.create(req.body);
    this.authService
      .registerUser(registerUserDTO!)
      .then((user) => res.json(user))
      .catch((error) => this.handleError(error, res));
  };
  loginUser = (req: Request, res: Response) => {
    const [error, loginUserDTO] = LoginUserDTO.login(req.body);
    this.authService
      .loginUser(loginUserDTO!)
      .then((user) => res.json(user))
      .catch((error) => this.handleError(error, res));
  };
  validateEmail = (req: Request, res: Response) => {
    const { token } = req.params;

    this.authService
      .validateEmail(token)
      .then(() => res.json("Email was validated properly"))
      .catch((error) => this.handleError(error, res));
  };
}

import { bcryptAdapter } from "../../config/bcrypt.adapter";
import { envs } from "../../config/envs";
import { jwtAdapter } from "../../config/jwt.adapter";
import { UserModel } from "../../data";
import { CustomError, RegisterUserDTO, UserEntity } from "../../domain";
import { LoginUserDTO } from "../../domain/dtos/auth/login-user.dto";
import { EmailService } from "./email.service";

export class AuthService {
  constructor(private readonly emailService: EmailService) {}

  public async registerUser(registerUserDto: RegisterUserDTO) {
    const existUser = await UserModel.findOne({ email: registerUserDto.email });
    if (existUser) throw CustomError.badRequest("Email already exists");
    try {
      const user = new UserModel(registerUserDto);

      //Encriptar contraseña
      user.password = bcryptAdapter.hash(registerUserDto.password);
      await user.save();

      //Email de confirmación
      this.sendEmailValidationLink(user.email);

      const { password, ...userEntity } = UserEntity.fromObject(user);

      //JWT
      const token = await jwtAdapter.generateToken(
        { id: user.id },
        envs.JWT_SEED,
      );
      if (!token) throw CustomError.internalServer("Error while creating JWT");

      return { user: userEntity, token };
    } catch (error) {
      throw CustomError.internalServer(`${error}`);
    }
  }

  public async loginUser(loginUserDto: LoginUserDTO) {
    const existUser = await UserModel.findOne({ email: loginUserDto.email });
    if (!existUser) throw CustomError.badRequest("User not exists");
    const isMatching = bcryptAdapter.compare(
      loginUserDto.password,
      existUser.password,
    );

    if (!isMatching) {
      throw CustomError.badRequest("Invalid Password");
    }
    const { password, ...userEntity } = UserEntity.fromObject(existUser);
    const token = await jwtAdapter.generateToken(
      {
        id: existUser.id,
        email: existUser.email,
      },
      envs.JWT_SEED,
    );
    if (!token) throw CustomError.internalServer("Error while creating JWT");

    return { user: userEntity, token };
  }

  private sendEmailValidationLink = async (email: string) => {
    const token = await jwtAdapter.generateToken({ email }, envs.JWT_SEED);
    if (!token) throw CustomError.internalServer("Error while creating JWT");

    const link = `${envs.WEBSERVICE_URL}/auth/validate-email/${token}`;
    const html = `
      <h1>Validate your email</h1>
      <p>Click on the following link to validate your email</p>
      <a href="${link}">Validate your email: ${email}</a>
    `;
    const options = {
      to: email,
      subject: "Validate your email",
      htmlBody: html,
    };
    const isSent = await this.emailService.sendEmail(options);
    if (!isSent) throw CustomError.internalServer("Error sending email");
    return true;
  };

  public validateEmail = async (token: string) => {
    const payload = await jwtAdapter.validateToken(token);
    if (!payload) throw CustomError.unauthorized("Invalid token");

    const { email } = payload as { email: string };
    if (!email) throw CustomError.internalServer("Email not in token");

    const user = await UserModel.findOne({ email });
    if (!user) throw CustomError.badRequest("Email not exists");

    user.emailValidated = true;
    await user.save();

    return true;
  };
}

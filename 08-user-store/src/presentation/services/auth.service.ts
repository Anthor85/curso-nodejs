import { bcryptAdapter } from "../../config/bcrypt.adapter";
import { envs } from "../../config/envs";
import { jwtAdapter } from "../../config/jwt.adapter";
import { UserModel } from "../../data";
import { CustomError, RegisterUserDTO, UserEntity } from "../../domain";
import { LoginUserDTO } from "../../domain/dtos/auth/login-user.dto";

export class AuthService {
  constructor() {}

  public async registerUser(registerUserDto: RegisterUserDTO) {
    const existUser = await UserModel.findOne({ email: registerUserDto.email });
    if (existUser) throw CustomError.badRequest("Email already exists");
    try {
      const user = new UserModel(registerUserDto);

      //Encriptar contraseña
      user.password = bcryptAdapter.hash(registerUserDto.password);
      await user.save();

      //JWT

      //Email de confirmación

      const { password, ...rest } = UserEntity.fromObject(user);

      return { user: rest, token: "ABC" };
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
}

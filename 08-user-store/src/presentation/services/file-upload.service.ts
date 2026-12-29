import { UploadedFile } from "express-fileupload";
import path from "path";
import fs from "fs";
import { uuidv4 } from "../../config/uuid.adapter";
import { CustomError } from "../../domain";

export class FileUploadService {
  private validExtension: string[] = ["png", "jpg", "jpeg", "gif"];
  constructor(private readonly uuid = uuidv4) {}

  async checkFolder(folderPath: string) {
    if (!fs.existsSync(folderPath)) fs.mkdirSync(folderPath);
  }

  private async uploadFile(file: UploadedFile, folder: string) {
    const fileExtension = file.mimetype.split("/").at(1) ?? ""; //2ª posición - extensión
    if (!this.validExtension.includes(fileExtension))
      throw CustomError.badRequest(
        `Invalid extension: ${fileExtension}, valid ones ${this.validExtension}`,
      );
    const destination = path.resolve(__dirname, "../../..", folder);
    this.checkFolder(destination);

    const fileName = `${this.uuid()}.${fileExtension}`;
    file.mv(destination + `/${fileName}`);
    return destination + `/${fileName}`;
  }

  async uploadSingle(file: UploadedFile, folder: string = "uploads") {
    try {
      const fileName = await this.uploadFile(file, folder);

      return { fileName };
    } catch (error) {
      console.error({ error });
      throw error;
    }
  }
  async uploadMultiple(files: UploadedFile[], folder: string = "uploads") {
    const fileNames = await Promise.all(
      files.map(async (file) => await this.uploadFile(file, folder)),
    );
    return { fileNames };
  }
}

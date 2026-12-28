import mongoose from "mongoose";

interface ConnectionOptions {
  mongoUrl: string;
  dbName: string;
}

export class MongoDatabase {
  static async connect({ mongoUrl, dbName }: ConnectionOptions) {
    try {
      await mongoose.connect(mongoUrl, {
        dbName,
      });
      console.log("Mongo connected!");
      return true;
    } catch (error) {
      console.error("Mongo connection error");
      throw new Error("Mongo connection error");
    }
  }

  static async disconnect() {
    await mongoose.disconnect();
  }
}

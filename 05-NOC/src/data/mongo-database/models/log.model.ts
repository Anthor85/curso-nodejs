import mongoose from "mongoose";
import { LogSeveritiyLevel } from "../../../domain/entities/log.entity";

const logSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true,
  },
  origin: {
    type: String,
  },
  level: {
    type: String,
    enum: LogSeveritiyLevel,
    default: LogSeveritiyLevel.low,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export const LogModel = mongoose.model("Log", logSchema);

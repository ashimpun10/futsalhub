import { randomInt } from "crypto";

const generateOtp = (): string =>
  randomInt(0, 1_000_000).toString().padStart(6, "0");

export default generateOtp;

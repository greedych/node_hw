import fs from "fs/promises";

export const loggMessage = async (text) => {
  try {
    await fs.appendFile("log.txt", text);
  } catch (e) {
    console.error(e);
  }
};

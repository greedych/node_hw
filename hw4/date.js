import moment from "moment";
import { configDotenv } from "dotenv";
import fs from "fs";

configDotenv();
const fileName = process.env.FILENAME;

console.log(moment().format(`DD-MM-YYYY`));
console.log(moment().format(`MMM Do YY`));
console.log(moment().format(`dddd`));

fs.writeFile(fileName, "this is my file", (err) => {
  if (err) {
    return console.error(err);
  }
  console.log("done");
});

fs.readFile(fileName, "utf8", (err, data) => {
  if (err) {
    return console.error(err);
  }
  console.log(data);
});

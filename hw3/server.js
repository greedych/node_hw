import { error } from "console";
import fs from "fs";

fs.mkdir("./myFolder", (err) => {
  if (err) {
    console.error(err);
  }
  console.log("Dir created");
});

// fs.rmdir("./myFolder", (err) => {
//   if (err) {
//     console.error(err);
//   }
//   console.log("Dir deleted");
// });

fs.writeFile("./log.txt", "Node.js is awesome!", (err) => {
  if (err) {
    console.error(err);
  }
  console.log("Done");
});

fs.readFile("./log.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
  }
  console.log(data);
});

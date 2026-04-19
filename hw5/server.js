import http from "http";
import fs from "fs";

// 1

// const server = http.createServer((req, res) => {
//   res.setHeader("Content-Type", "text/plain; charset=utf-8");

//   const authorizationHeaders = req.headers["authorization"];

//   if (!authorizationHeaders) {
//     res.statusCode = 401;
//     res.end("Unauthorized");
//     return;
//   }

//   res.statusCode = 200;
//   res.end("Authorization header received");
// });

//2

// const server = http.createServer((req, res) => {
//   try {
//     throw new Error("Test error ");
//   } catch (err) {
//     fs.appendFile("errors.txt", err.message, (err) => {
//       if (err) {
//         console.error(err);
//       }
//     });

//     res.statusCode = 500;
//     res.setHeader("Content-Type", "text/plain; charset=utf-8");
//     res.end("Internal Server Error");
//   }
// });

//3

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");

  if (req.method === "PUT") {
    res.statusCode = 200;
    res.end("PUT-запрос обработан");
  } else if (req.method === "DELETE") {
    res.statusCode = 200;
    res.end("DELETE-запрос обработан");
  } else {
    res.statusCode = 405;
    res.end(`этот метод не потдерживается ${req.method}`);
  }
});

server.listen(3333, () => {
  console.log("Server running at http://localhost:3333");
});

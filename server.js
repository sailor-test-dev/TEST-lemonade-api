import http from "node:http";

const port = process.env.PORT || 4000;

http.createServer((req, res) => {
  res.setHeader("content-type", "application/json");
  res.end(JSON.stringify({ flavours: ["classic", "mint", "ginger"] }));
}).listen(port, () => console.log(`Listening on ${port}`));

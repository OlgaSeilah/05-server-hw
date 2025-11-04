import http from "node:http";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 9001;
const server = http.createServer((req, res) => {
    res.writeHead(200, {"Content-Type": "text/plain; charset=utf-8"});

    let usernameFromUrl = req.url.split("/")[1];

    if (req.url === "/") {
        res.write("Hello, anonymous user!");
    } else {
        res.write(`Hello, ${usernameFromUrl}!`);
    }
    res.end();
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});
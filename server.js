const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

const server = http.createServer((req, res) => {

    // Obsługa plików statycznych
    if (req.method === "GET") {

        if (req.url === "/" || req.url === "/index.html") {
            fs.readFile("index.html", (err, data) => {
                if (err) {
                    res.writeHead(404);
                    res.end("404 Not Found");
                } else {
                    res.writeHead(200, {"Content-Type": "text/html"});
                    res.end(data);
                }
            });
        }

        else if (req.url === "/style.css") {
            fs.readFile("style.css", (err, data) => {
                if (err) {
                    res.writeHead(404);
                    res.end("404 Not Found");
                } else {
                    res.writeHead(200, {"Content-Type": "text/css"});
                    res.end(data);
                }
            });
        }

        else if (req.url === "/script.js") {
            fs.readFile("script.js", (err, data) => {
                if (err) {
                    res.writeHead(404);
                    res.end("404 Not Found");
                } else {
                    res.writeHead(200, {"Content-Type": "text/javascript"});
                    res.end(data);
                }
            });
        }

        // Pobieranie komentarzy
        else if (req.url === "/comments") {
            fs.readFile("comments.json", (err, data) => {
                if (err) {
                    res.writeHead(500);
                    res.end("Server error");
                } else {
                    res.writeHead(200, {"Content-Type": "application/json"});
                    res.end(data);
                }
            });
        }

        else {
            res.writeHead(404);
            res.end("404 Not Found");
        }
    }

    // Dodawanie komentarza
    else if (req.method === "POST" && req.url === "/comments") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const newComment = JSON.parse(body);

            fs.readFile("comments.json", (err, data) => {

                let comments = [];

                if (!err) {
                    comments = JSON.parse(data);
                }

                newComment.id = comments.length + 1;
                comments.push(newComment);

                fs.writeFile("comments.json", JSON.stringify(comments, null, 2), err => {

                    if (err) {
                        res.writeHead(500);
                        res.end("Error saving comment");
                    } else {
                        res.writeHead(200, {"Content-Type": "application/json"});
                        res.end(JSON.stringify(newComment));
                    }

                });

            });

        });

    }

});

server.listen(PORT, () => {
    console.log(`Serwer działa na http://localhost:${PORT}`);
});
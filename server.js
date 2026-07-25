const http = require("http");
const fs = require("fs");

//==============================
// Read Users
function readUsers() {
    const data = fs.readFileSync("users.json", "utf8");
    return JSON.parse(data);
}

//==============================
// Save Users
function saveUsers(users) {
    fs.writeFileSync(
        "users.json",
        JSON.stringify(users, null, 2)
    );
}

//==============================
// Create Server
const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "application/json");

    //=========================================
    // POST /user
    if (req.method === "POST" && req.url === "/user") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const users = readUsers();

            const newUser = JSON.parse(body);

            const exists = users.find(
                user => user.email === newUser.email
            );

            if (exists) {
                res.end(JSON.stringify({ message: "Email already exists" }));
                return;
            }

            users.push(newUser);

            saveUsers(users);

            res.end(JSON.stringify({ message: "User Added" }));

        });

    }

    //=========================================
    // PATCH /user/:id
    else if (req.method === "PATCH" && req.url.startsWith("/user/")) {

        const id = parseInt(req.url.split("/")[2]);

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            const users = readUsers();

            const updatedData = JSON.parse(body);

            const user = users.find(u => u.id === id);

            if (!user) {
                res.end(JSON.stringify({ message: "User not found" }));
                return;
            }

            if (updatedData.email) {

                const emailExists = users.find(
                    u => u.email === updatedData.email && u.id !== id
                );

                if (emailExists) {
                    res.end(JSON.stringify({ message: "Email already exists" }));
                    return;
                }

                user.email = updatedData.email;
            }

            if (updatedData.name) {
                user.name = updatedData.name;
            }

            if (updatedData.age) {
                user.age = updatedData.age;
            }

            saveUsers(users);

            res.end(JSON.stringify({ message: "User Updated" }));

        });

    }

    //=========================================
    // DELETE /user/:id
    else if (req.method === "DELETE" && req.url.startsWith("/user/")) {

        const id = parseInt(req.url.split("/")[2]);

        const users = readUsers();

        const index = users.findIndex(user => user.id === id);

        if (index === -1) {
            res.end(JSON.stringify({ message: "User not found" }));
            return;
        }

        users.splice(index, 1);

        saveUsers(users);

        res.end(JSON.stringify({ message: "User Deleted" }));

    }

    //=========================================
    // GET /user
    else if (req.method === "GET" && req.url === "/user") {

        const users = readUsers();

        res.end(JSON.stringify(users, null, 2));

    }

    //=========================================
    // GET /user/:id
    else if (req.method === "GET" && req.url.startsWith("/user/")) {

        const id = parseInt(req.url.split("/")[2]);

        const users = readUsers();

        const user = users.find(u => u.id === id);

        if (!user) {
            res.end(JSON.stringify({ message: "User not found" }));
            return;
        }

        res.end(JSON.stringify(user, null, 2));

    }

    //=========================================
    // Route Not Found
    else {

        res.statusCode = 404;

        res.end(JSON.stringify({
            message: "Route Not Found"
        }));

    }

});

//==============================
// Run Server
server.listen(3000, () => {
    console.log("Server is running...");
});
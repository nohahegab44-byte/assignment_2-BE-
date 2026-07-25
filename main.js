const path = require("path");
const fs = require("fs");
const EventEmitter = require("events");

//========================================================
//1. Write a function that logs the current file path and directory.
function showPath() {
    console.log({
        File: __filename,
        Dir: __dirname
    });
}
showPath();

//========================================================
//2. Write a function that takes a file path and returns its file name.
function getFileName(filePath) {
    return path.basename(filePath);
}
console.log(getFileName(__filename));

//========================================================
//3. Write a function that builds a path from an object.
function buildPath({ dir, name, ext }) {
    return path.join(dir, name + ext);
}

console.log(
    buildPath({
        dir: "/folder",
        name: "app",
        ext: ".js"
    })
);

//========================================================
//4. Write a function that returns the file extension from a given file path.
function getFileExtension(filePath) {
    return path.extname(filePath);
}
console.log(getFileExtension(__filename));

//========================================================
//5. Write a function that parses a given path and returns its name and ext.
function parsePath(filePath) {
    const parsed = path.parse(filePath);

    return {
        Name: parsed.name,
        Ext: parsed.ext
    };
}
console.log(parsePath(__filename));

//========================================================
//6. Write a function that checks whether a given path is absolute.
function isAbsolutePath(filePath) {
    return path.isAbsolute(filePath);
}
console.log(isAbsolutePath(__filename));

//========================================================
//7. Write a function that joins multiple segments.
function joinPaths(...segments) {
    return path.join(...segments);
}
console.log(joinPaths("folder1", "folder2", "file.txt"));

//========================================================
//8. Write a function that resolves a relative path to an absolute one.
function resolvePath(relativePath) {
    return path.resolve(relativePath);
}
console.log(resolvePath("./notes.txt"));

//========================================================
//9. Write a function that joins two paths.
function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

//========================================================
//10. Write a function that deletes a file asynchronously.
function deleteFile(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) {
            console.log("Error deleting file:", err);
            return;
        }
        console.log("The file is deleted.");
    });
}


// deleteFile("file.txt");

//========================================================
//11. Write a function that creates a folder synchronously.
function createFolder(folderPath) {
    fs.mkdirSync(folderPath, { recursive: true });
    console.log("Success");
}
createFolder("./newFolder");

//========================================================
//12. Create an event emitter that listens for a "start" event.
const emitter = new EventEmitter();

emitter.on("start", () => {
    console.log("Welcome event triggered!");
});

emitter.emit("start");

//========================================================
//13. Emit a custom "login" event with a username parameter.
emitter.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");

//========================================================
//14. Read a file synchronously and log its contents.
function readFileSyncExample(filePath) {
    try {
        const data = fs.readFileSync(filePath, "utf8");
        console.log(data);
    } catch (err) {
        console.error(err);
    }
}

// Uncomment if notes.txt exists
// readFileSyncExample("./notes.txt");

//========================================================
//15. Write asynchronously to a file.
function writeFileAsync(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.error(err);
            return;
        }

        console.log("File written successfully.");
    });
}

writeFileAsync("./async.txt", "Async save");

//========================================================
//16. Check if a directory exists.
function checkDirectoryExists(dirPath) {
    return fs.existsSync(dirPath);
}

console.log(checkDirectoryExists("./newFolder"));

//========================================================
//17. Write a function that returns the OS platform and CPU architecture.
const os = require("os");

function getOSInfo() {
    return {
        Platform: os.platform(),
        Arch: os.arch()
    };
}

console.log(getOSInfo());
//================================================================
//18. Use a readable stream to read a file in chunks and log each chunk. 
const readStream = fs.createReadStream("./big.txt", "utf8");

readStream.on("data", (chunk) => {
    console.log(chunk);
});

readStream.on("end", () => {
    console.log("Finished Reading");
});
//================================================================
//19. Use readable and writable streams to copy content from one file to another. 
const readStream = fs.createReadStream("./source.txt");
const writeStream = fs.createWriteStream("./dest.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
    console.log("File copied using streams");
});
//================================================================
//20. Create a pipeline that reads a file, compresses it, and writes it to another file. 
const zlib = require("zlib");
const { pipeline } = require("stream");

const readStream = fs.createReadStream("./data.txt");
const writeStream = fs.createWriteStream("./data.txt.gz");

pipeline(
    readStream,
    zlib.createGzip(),
    writeStream,
    (err) => {
        if (err) {
            console.log("Error:", err);
        } else {
            console.log("File compressed successfully");
        }
    }
);
//================================================================

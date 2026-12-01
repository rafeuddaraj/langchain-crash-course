// Hostinger starts this file. The app itself runs from the server folder.
process.chdir(__dirname + "/server");
import("./server/src/index.js");

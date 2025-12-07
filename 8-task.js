const path = require('path');
function chekPath(p) {
    return path.isAbsolute(p);
}
console.log("1)",chekPath("/users/test/a.js"));
console.log("2)",chekPath("users/test/a.js")); 
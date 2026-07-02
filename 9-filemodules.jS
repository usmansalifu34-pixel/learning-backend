const path = require('path')
console.log(path.sep)

const filepath = path.join("/folder","content","test.txt")
const base = path.basename(filepath)
console.log(filepath)
console.log(base)
const absolute = path.resolve(__dirname,"folder","content","test.txt")
console.log(absolute)
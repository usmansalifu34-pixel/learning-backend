const {readFileSync,writeFileSync} = require('fs')
console.log("start")
const first = readFileSync("./folder/test.txt",'utf-8')
const second = readFileSync("./folder/content/test2.txt",'utf-8')
console.log(first, second)

writeFileSync("./folder/test4.txt","\nOVERWRITTEN FILE",{flag: 'a'})
console.log(readFileSync("./folder/test.txt",'utf-8'))
console.log("end")
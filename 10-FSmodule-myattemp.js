const { appendFile, writeFile } = require('fs')
const fs = require('fs/promises')
console.log("about to read file")
// fs.readFile("test.py","utf8",(err,data)=>{
//     if(err)return console.log("error reading file")
//         console.log(data)
//     console.log("file read successfully")
// })
// console.log("Reading file")

// fs.readFileSync("test.py","utf8",(err,data)=>{
//     if(err)return console.log("error reading file")
//         console.log(data)
//     console.log("file read successfully")
// })
// console.log("Reading file")
async function append(file,string){
    try{
         const append = await fs.appendFile(file,`\n ${string}`)
    }
   catch(err){
    console.log(err)
   }
}
// fs.appendFile("test.py","\nprint('welcome to my world')",(err,data)=>{
//     if(err)return console.log("error")
//         console.log("done")
// })

// fs.readFile("test.py","utf8",(err,data)=>{
//     if(err)return console.log("error reading file")
//         console.log(data)
//     console.log("file read successfully")
// })
// console.log("Reading file")
let text = "welcome to my world"
append("test.txt",text)
async function readfile(file){
    try{
        const data = await fs.readFile(file,'utf-8')
        console.log(data)
    }
    catch(err){
        console.log(err)
    };
    
}
readfile("test.txt")

async function writefile(file,data) {
    try{
        await writeFile(file,data)
        console.log("file was written successfully")
    }
    catch(err){
        console.error(err)
    }
    
}
writefile("./folder/content/test.txt","this is my second file")

readfile("test2.txt")
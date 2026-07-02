const {readFile,writeFile,appendFile} = require("fs")
const fs = require('fs/promises')
// readFile("./folder/content/test2.txt",'utf-8',(err,data)=>{
//     if(err)return console.log("error reading file")
//         console.log(data)
// })
// writeFile("./folder/info.txt","Yo, my name is none of your business, i'm currently learning nodeJS",(err,data)=>{
//     if(err)return console.log("error writing file")
//         console.log("check the folder")
// })
// writeFile("./folder/info.txt","Yo, my name is none of your business, i'm currently learning nodeJS",(err,data)=>{
//     if(err)return console.log("error writing file")
//         console.log("check the folder")
// })
// appendFile("./folder/info.txt","\ncool right? hehe",(err,data)=>{
//     if(err)return console.error("error appending to file")
//         console.log("check again")
// })
console.log("start")
async function readfile(file) {
    try{
        const data = await fs.readFile(file,'utf-8')
        console.log(data)
    }
    catch(error){
        console.log("error reading file")
    }
    
}
readfile("./folder/info.txt")
async function append(file,data) {
    try{
        await fs.appendFile(file,`\n${data}`)
        console.log("done")
    }
    catch(error){
        console.log(error)
    }
}
append("./folder/test.txt","back here i guess")
async function write(file,data) {
    try{
        await fs.writeFile(file,data)
        console.log("check")
    }
    catch(error){
        console.log(error)
    }
}
write("./folder/test3.txt","let's see what this does")

console.log("finish")
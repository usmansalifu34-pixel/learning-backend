const num1 = 5
const num2 = 10
function addvalues(){
    console.log(`The sum is ${num1+num2}`)
}
module.exports.addvalues = addvalues
function subtract(){
    console.log(`value = ${num1-num2}`)
}
addvalues()
subtract()
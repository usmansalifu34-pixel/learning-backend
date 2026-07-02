// this is a built in module
const os = require('os')
// info about user
const user = os.userInfo()
console.log(user)
// returns the running time of the system in seconds
const uptime = os.uptime()
console.log(uptime)

const currentOS = {
    name: os.type(),
    release: os.release(),
    memory: os.totalmem(),
    free: os.freemem()
}
console.log(currentOS)
const http = require('http')
const server = http.createServer((req,res)=>{
    
        if(req.url==='/'){
         res.write('<h1 style= "font-family: monospace;">Welcome to my page</>')
        res.end()
    }
    if(req.url==='/about'){
        res.write("This is my about page")
        res.end()
    }
    if(req.url==='/navigate'){
        res.end("This is the navigation page")
    }
    
    
    res.setHeader("content-type","text/html")
    res.statusCode= 404
        
        res.end("ERROR 404\n<a href='/'>Back to home</a>")
    
        
    
})
server.listen(5000)
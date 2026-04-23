const http = require('http')
const fs = require('fs')

const server = http.createServer();

server.on("request" , (req , res)=>{
    if(req.url === "/create-config" && req.method === "GET"){

        fs.writeFile("config.json" , `{ "app" : "InventorySystem" , "version" : 2.0 }` , (err) =>{
            if(err){
                console.log("Error" + err);
            }
            else {
                res.end("File Created")
            }
            } 
        )
    }
    else {
        res.end("Incorrect Path")
    }
})

server.listen(3000);
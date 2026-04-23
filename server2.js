const http = require('http')
const fs = require('fs')

const server = http.createServer();

server.on('request' , (req, res)=>{
    if(req.url === "/remove-old-file" && req.method === 'GET'){
        fs.unlink("old_data.txt" , (err)=>{
            if(err){
                console.log(err);
            }
            else{
                res.end("File Deleted Successfully");
            }
        })
    }
    else {
        res.end("Incorrect Path")
    }
})

server.listen(3000);
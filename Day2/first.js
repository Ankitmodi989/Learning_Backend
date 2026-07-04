const http = require("http");

const connection = http.createServer((req, res) => {
        // res.end("Fuck kr dunga");

        if(req.url===('/')){
            res.end("Hello ji kese ho aap")
        }else if(req.url===('/contact')){
            res.end("This ia a contact page");
        }else{
            res.end("page not found");
        }
});
connection.listen(200, () => {
    console.log("Server started at port no. 200");
})



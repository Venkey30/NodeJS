var express = require('express');
var app = express();

app.get("/", function(req, res){
    res.send("Welcome to Raji Tiffin center");
});

app.get("/idli", function(req, res){
    res.send("Isthuna...idli...thesuko...DDDD");
});

app.get("/dosa", function(req, res){
    res.send("Wait...Idigo Dosa, ...");
});

app.get("/products", function(req, res){
    res.send("Products list: Idli, Dosa");
});

app.listen(4500, function(){
    console.log('server running on port 4500');
});

/* Basic request server ni setup cheyadaniki manam expressjs ni use chesukoni setup chesukunam  */
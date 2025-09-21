//var fs = require("fs");
//var d1 = new Date()
//console.log(fs);

// var data = fs.readFileSync("students.txt")//readFileSync use chesi manam file ni read cheyochu
// console.log(data);
// console.log(data.toString());//toString will convert the buffer or binary code into string format

// fs.writeFileSync("employess.txt", "Raji Sony Venkat Avinash Ananya Suresh Naresh");
//writeFileSync is created the new txt file 

/* var fs = require("fs");
//var data = fs.readFileSync("students34ts.txt");
console.log("middle line");
fs.readFile("students.txt", function(err, fdata){
    console.log(err)
    console.log(fdata);
});
console.log("last line") */

/* var fs = require("fs");
console.log("middle line");
fs.readFile("books.json", function (err, fdata){
    console.log(err);
    console.log(fdata.toString());
});
console.log("last line"); */

var fs = require("fs");
console.log("middle line");
fs.readFile("20mb.json", function (err, fdata){
    console.log(err);
    //var users = fdata.toString();
    var users = JSON.parse (fdata.toString()); //JSON.parse will convert the string data into object data
    var londonusers = users.filter((user)=>{
        // if(user.address.includes('London')){
        //     return true
        // }
        // if(user.name.includes('John')){
        //     return true
        // }
        if(user.name.includes('John') && user.address.includes("London")){
            return true
        }
    })
    console.log(londonusers);
    console.log(londonusers.length);
    console.log(users.length);

    //console.log(typeof users);
    //console.log(users[0]);
    //console.log(fdata.toString());
});
   console.log("last line");


/* var fs = require("fs");
try{

    var data = fs.readFileSync("students34ts.txt");
}catch{
    console.log("some error occured")

} */

//eam ayina error vasthe try catch blocks petukoni catch block lo error ni handle cheyochu

//console.log("middle line");

// fs.readFile("students49.txt", function(err, fdata){
//     console.log(err)
//     console.log(fdata);

// });
//console.log("last line")


//readFile is a first class function ==>call back function ==>call back function data ni read chesthundhii

//call back function file ni read cheyalii ante first argument ga file name ni pass cheyali and second arrgument ga function ni pass cheyali.
//readFile anedhi file ni read chesi function ki data pass chesthundhi. function ki malli two arguments untayi
//like file ni read chesinapudu err ravochu or data ravochu.
//function lo first argument ga always err undali eighter data vachina rakapoyina. err uante err pass chesthadhi 
//lekapothe second argument ki null pass chesthundhi.

//err vache situations two uantayi avi file ki permission lekapovadam and file name incorrect evadam.
//file name incorrect easthe no such file or directory ani vasthadhi and fdata loki undefined vasthadhi.

//difference between readFileSync and readFile.
//  ==>readFileSync anedhi first class function kadhu. readFile anedhi first class function
//  ==>readFileSync lo err handle cheyalemu. readFile call back function lo err handle cheyochu.

//readFile call back function use chesi err handling anedhi cheyochu 
//ala kakunda normal function use chesthe err handle kosam try catch blocks use cheyali


/* fs module use chesi manam file ni read chestham and new file ni create chestham */

/* Asynchronous function: functions ni non sequence ga read chesthe dhanini asynchronous function antamu
==>data ni read chesedhi yedaina sare time taking kabati asynchronous functions ni use chesi read cheyali
   Synchronous function: functions ni sequence lo read chesthe vatini synchronous functions antamu
 */
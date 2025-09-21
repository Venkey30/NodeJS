var url = require("url");
//var u = "https://localhost:3000/user?userId=5896544";
//console.log(url);
//console.log(url.parse(u));

// var v = "https://edupoly.vercel.app/Training/Nodejs/Nodejs-Modules/Nodejs-Path-Modules";
// console.log(v);
// console.log(url.parse(v));


var y = "https://www.flipkart.com/mshine-wooden-xylophone-kids-8-note-colorful-musical-toy-safe-durable-age-3/p/itmfb9657531d496?pid=MTYHDR3JKGZCJBZF&lid=LSTMTYHDR3JKGZCJBZF73XML5&marketplace=FLIPKART&q=musical+toy&store=tng&srno=s_1_8&otracker=AS_Query_OrganicAutoSuggest_2_4_na_na_na&otracker1=AS_Query_OrganicAutoSuggest_2_4_na_na_na&fm=organic&iid=4d632237-569b-47bf-a9a8-13082e3e578a.MTYHDR3JKGZCJBZF.SEARCH&ppt=None&ppn=None&ssid=ow4apztyyo0000001752303546596&qH=287419bdddbcd4d4";

var x = new URL(y);
//console.log(x);
//console.log(x.searchParams.values()); // This will give you an iterator of the query parameters
console.log(x.searchParams.get("pid")); // This will get the value of the 'pid' query parameter
console.log(x.searchParams.get("lid")); // This will get the value of the 'lid' query parameter
console.log(x.searchParams.get("ssid")); // This will get the value of the 'ssid' query parameter

// for (var e of x.searchParams.entries()) {
//     console.log(e);
// }


// console.log(y);
// console.log(url.parse(y));
// console.log(url.parse(y).host); //host will give the host name with port number if specified
// console.log(url.parse(y).hostname); //hostname will give the host name without port number.
// console.log(url.parse(y).query); //search will give the query parameters in the URL
// console.log(url.parse(y).search); //search will give the query parameters in the URL

/* Diffrence between host and hostname
==>Host includes the port number if specified, while hostname does not.
==>Host is the full address of the server, including the port number, while hostname is just the domain name or IP address without the port.


What is search parameter in URL?
==>The search parameter in a URL refers to the part of the URL that contains query parameters.
==>It is typically used to pass additional information to the server, such as search queries or filters.
//console.log(url.parse(y).host);
//console.log(url.parse(y).hostname);
*/

/* Different types of applications
==>Web applications: These are applications that run on a web server and can be accessed through a web browser.
==>Mobile applications: These are applications that run on mobile devices, such as smartphones and tablets 
==>Desktop applications: These are applications that run on a desktop or laptop computer.
==>Server applications: These are applications that run on a server and provide services to other applications. 
==>Command-line applications: These are applications that run in a command-line interface (CLI) and are typically used for automation or scripting tasks.
==>API applications: These are applications that provide an interface for other applications to interact with, typically through HTTP requests.
==>Single-page applications (SPAs): These are web applications that load a single HTML page and dynamically update the content as the user interacts with the application.
==>Progressive web applications (PWAs): These are web applications that use modern web capabilities to deliver an app-like experience to users, including offline access and push notifications.
==>Microservices: These are applications that are built as a collection of small, independent services that communicate with each other over a network.
==>IOT Applications: These are applications that run on Internet of Things (IoT) devices and typically involve collecting and processing data from sensors or other devices.
==>Emabaded Application

*/
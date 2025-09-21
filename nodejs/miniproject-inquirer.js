var inquirer = require("inquirer");

var prompt = inquirer.createPromptModule();

var questions = [
    {
        type: 'input',
        name: 'a',
        message: "Enter the first number"
},
{
        type: 'input',
        name: 'b',
        message: "Enter the second number"
},
];
// prompt(questions).then((res)=>{
//     console.log(res);
//     console.log(+res.a + +res.b);
// });

prompt(questions).then(({a, b})=>{
    console.log(+a + +b);
});



//console.log(prompt);

/* inquirer ni package or module ani kuda anochuu */

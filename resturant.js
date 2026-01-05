//task 1

let resturant_name = "The Ghosty Kitchen";
let resturant_theme="Make food thrills";
let resturant_address="miyapur,HYDERABAD";
let resturant_rating="5";
var itemprice=120;
const  time="9:00AM - 10PM";
console.log(resturant_name);
console.log(resturant_theme);
console.log(resturant_address);
console.log(resturant_rating);
console.log(itemprice);
console.log(time);


//task 2

function product(a,b)
{
    return a*b;
}

console.log(product(3,4));
let price;
let quantity;
function calc_totalprice(price,quantity){
          return price*quantity;
}

console.log(calc_totalprice(100,4));
 let name;
function greeting(name){
    return "welcome to THE GHOSTY KITCHEN, " + name + "!";
}

console.log(greeting("vyshnavi"));

const greet = () => console.log("hello world");
greet();
let a;
let b;
let sum,sub,multiply,division;
function arthemitc_operations(a,b)
{
     
      console.log(sum = a + b);
      console.log(sub = a-b);
      console.log(multiply = a*b);
      console.log(division = a/b);
}


console.log(arthemitc_operations(24,6));




//task3

//customer summary and thier orders

alert("WELCOME TO THE GHOSTY KITCHEN RESTURANT!");
 let username= prompt("enter your name: ");
 let item = prompt("what you want to order!");
 let qty = prompt("how many plates ?");

 alert(
     "order summary :\n "+
     "NAME : " + username + "\n" +
     "item ordered :" + item + "\n" +
     "qty : " + qty + "\n" + "thanks for ordering!"
 )

 //task 4

 function changetext(){
    document.getElementById("demo").innerHTML = "this is new content!"
 }

 function addtext() {
    let newpara= document.createElement("p");
    newpara.innerHTML = "This is new dynamic text!";
    document.getElementById("container").appendChild(newpara);
}

function removetext() {
    let box = document.getElementById("container");
    if (box.lastChild) {
        box.removeChild(box.lastChild);
    }
}

function replaceAll() {
    document.getElementById("container").innerHTML = "<h3>Everything replaced!</h3>";
}
*/


//task5 


function changeStyle() {
    var para = document.getElementById("myPara");

    para.style.color = "red";
    para.style.fontSize = "30px";
     para.style.backgroundColor = "yellow";
}
let operator=window.document.querySelectorAll(".operator");
let display=window.document.getElementById("display");
let arr=Array.from(operator); // pushing into array 
let string="";

function operation(inputstring){
    let match = inputstring.match(/^([\d.]+)\s*([\+\-\*\/\%])\s*([\d.]+)$/);
    let value=0;
    let firstnum,secondnum,op;
    if(match){
         firstnum=parseFloat(match[1]);
         secondnum=parseFloat(match[3]);
         op=match[2];
    }
    else{
        string="Invalid operation";
        display.value=string;
    }
    if(op=='+'){
         value=firstnum + secondnum;
    }
    else if(op=='-'){
        value=firstnum-secondnum;
    }
    else if(op=='*'){
        value=firstnum*secondnum;
    }
    else if(op=='/'){
        value=firstnum/secondnum;
    }
    else if(op=='%'){
        value=firstnum % secondnum;
    }
    return String(value);

}

arr.forEach(button=>{
   button.addEventListener("click",(e)=>{
     if(e.target.textContent=='='){
        string=operation(string);
        display.value=string;
     }
     else if(e.target.textContent=="AC"){
         string=" ";
         display.value=string;
     }
    
     else if(e.target.textContent=="DEL"){
        
        let newstring=string.substring(0,string.length-1);
        display.value=newstring;
    }
    
     else{
       string=string+e.target.textContent;
       display.value=string;}
   })
})

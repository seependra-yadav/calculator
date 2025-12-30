let btn = document.querySelectorAll("button");
let inpt = document.getElementById("input-box");
let output = document.querySelector("final-op");

let str ="";
let arr = Array.from(btn);
arr.forEach(button=>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML =='='){
            str = eval(str);
            inpt.value =str;
           

        }
        else if(e.target.innerHTML=='AC'){
            str ="";
            inpt.value = str;

        }
        else if(e.target.innerHTML =='DEL'){
            str = str.slice(0,-1);
            inpt.value = str;
        }
        else if(e.target.innerHTML == 'dec'){
            str+='.';
            inpt.value = str;
        }
        else if(e.target.innerHTML == '%'){
           let perStr = str.substring(0,str.length-1);
           perStr = perStr/100;
           inpt.value = perStr;
           return;
        }

        else{
            str +=e.target.innerHTML;
        inpt.value=str;
        }
        

    })
})


// without eval 

// let buttons = document.querySelectorAll("button");
// let input = document.getElementById("input-box");

// let expression ="";
// buttons.forEach(btn =>{
//     btn.addEventListener("click", ()=>{
//         let val = btn.innerText;

//        if(val ==='AC'){
//         expression =""
//         input.value="";
//         return;
//        } 

//        if(val==="DEL"){
//         expression = expression.slice(0,-1);
//         input.value = expression;
//         return;
//        }

//        if(val==='='){
//         input.value = calculate(expression);
//         expression = input.value;
//         return;
//        }
//        expression+=val;
//        input.value = expression;
//     });
    
// });


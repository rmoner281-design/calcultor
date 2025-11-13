document.getElementById("submit").addEventListener("click", function (){
    let result = document.getElementById("result")
    let num1 = document.getElementById ("num1").value;
    let num2 = document.getElementById ("num2").value;  
    let oper = document.getElementById ("oper").value

switch (oper){
    case "plus":
       result.innerHTML = Number(num1) + Number(num2);
       break;
    case "min":
        result.innerHTML = Number (num1) - Number (num2);
        break;
    case "mlt":
        result.innerHTML = Number (num1) * (num2);
        break;
    case "dev":
        result.innerHTML = Number (num1) / Number (num2)
}  
})


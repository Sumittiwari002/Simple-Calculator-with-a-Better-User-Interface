
document.getElementById('btn1').onclick = function(){
    let num1 = document.getElementById('txt1').value;
    let num2 = document.getElementById('txt2').value;

    console.log(num1,num2);

    num1 = + num1;
    num2 = + num2;

    if(num1 =="" || num2 =="")
    {
        document.querySelector('p').innerHTML= "All values are required";
    }
    else if(isNaN(num1) || isNaN(num2)){
        document.querySelector('p').innerHTML= "Value must be a number";
    }
    else{
        let ans = document.querySelector('p').innerHTML=`
        Sum: ${num1 + num2}`;
    }
}


document.getElementById('btn2').onclick = function(){
    let num1 = document.getElementById('txt1').value;
    let num2 = document.getElementById('txt2').value;

    console.log(num1,num2);

    num1 = + num1;
    num2 = + num2;

    if(num1 =="" || num2 =="")
    {
        document.querySelector('p').innerHTML= "All values are required";
    }
    else if(isNaN(num1) || isNaN(num2)){
        document.querySelector('p').innerHTML= "Value must be a number";
    }
    else{
        let ans = document.querySelector('p').innerHTML=`
        Substract: ${num1 - num2}`;
    }
}


document.getElementById('btn3').onclick = function(){
    let num1 = document.getElementById('txt1').value;
    let num2 = document.getElementById('txt2').value;

    console.log(num1,num2);

    num1 = + num1;
    num2 = + num2;

    if(num1 =="" || num2 =="")
    {
        document.querySelector('p').innerHTML= "All values are required";
    }
    else if(isNaN(num1) || isNaN(num2)){
        document.querySelector('p').innerHTML= "Value must be a number";
    }
    else{
        let ans = document.querySelector('p').innerHTML=`
        Multiplication: ${num1 * num2}`;
    }
}


document.getElementById('btn4').onclick = function(){
    let num1 = document.getElementById('txt1').value;
    let num2 = document.getElementById('txt2').value;

    console.log(num1,num2);

    num1 = + num1;
    num2 = + num2;

    if(num1 =="" || num2 =="")
    {
        document.querySelector('p').innerHTML= "All values are required";
    }
    else if(isNaN(num1) || isNaN(num2)){
        document.querySelector('p').innerHTML= "Value must be a number";
    }
    else{
        let ans = document.querySelector('p').innerHTML=`
        Division: ${num1 / num2}`;
    }
}


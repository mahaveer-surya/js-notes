// 

function sumfun(a,b){
    return a+b;
}

function calculator(num1, num2, callbackOperation){
    return callbackOperation(num1,num2)
}

const result = calculator(5,4,sumfun)
console.log(result)
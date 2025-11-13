console.log('working')
let number = document.getElementById('number');
let count =0;
number.innerHTML =count;
console.log(number.innerHTML)
document.getElementById('plusBtn').addEventListener("click",plusOne)
document.getElementById('minusBtn').addEventListener("click",minusOne)
document.getElementById('resetBtn').addEventListener("click",reset)
function plusOne(){
    count+=1;
    number.innerHTML =count;
}
function minusOne(){
    if(count>0){
        count-=1;
    }
    number.innerHTML =count;
}
function reset(){
    count=0;
    number.innerHTML =count;
}
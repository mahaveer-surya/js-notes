const button = document.getElementById('searchBtn');
const city = document.getElementById('inputcity');
console.log(button)
button.addEventListener('click',()=>{

    alert("Clicked"+ city.value);
});
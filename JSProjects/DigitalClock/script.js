console.log('Working ...')
let time = document.getElementById('time');
let date = document.getElementById('date');

setInterval(()=>{
    const d = new Date();
    const h = String(d.getHours()).padStart(2, '0');
    const m = String(d.getMinutes()).padStart(2, '0');
    const s = String(d.getSeconds()).padStart(2, '0');
    const day = String(d.getDate());
    const month = String(d.getMonth());
    const year = String(d.getFullYear());
    time.innerHTML = `<h2>${h} : ${m} : ${s}</h2>`;
    date.innerHTML = `<h2>${day} : ${month} : ${year}</h2>`;
},1000)


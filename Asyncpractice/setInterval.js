setInterval(printTime, 1000);

function printTime(){
    const t = new Date();
    console.log(`The Time is : ${t.getHours()} Hrs: ${t.getMinutes()} Min. : ${t.getSeconds()} Sec.`)
}
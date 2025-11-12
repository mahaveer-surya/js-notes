// Producing a code
const myPromise = new Promise(
    (resolve,reject)=>{
        let success = false; //for an example
        if(success){
            resolve('Operation succeeded !')
        }else{
            reject('Operation rejected')
        }
    }
);

// consuming a code 
//You handle the result of a promise using .then() and .catch():
myPromise.then(result=>{
    console.log(result); // if operation succeed
}).catch(error=>{
    console.error(error); // if it fails
}) //You can also use .finally(), which runs regardless of success or failure
.finally(()=>{
    console.log("Promise has settled (fulfilled or rejected)")
});

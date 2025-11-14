// 1. using a async keyword

async function greet(){
    return "Namaste";
}

greet().then(m => console.log(m))

// 2. using await keyword 
// You can await Promises inside an async function to make async code look synchronous.

async function userDetails(userId) {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
    const userdetail = await response.json();
    console.log("User ID : "+userdetail.id);
    console.log("User Name : "+userdetail.name);
    console.log("User Email : "+userdetail.email);
}

userDetails(1)
userDetails(2)

//  3. Error Handling with Try and catch

async function userDetailsWithTryAndCatch(userId) {
    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        const userdetail = await response.json();
        console.log("User ID : "+userdetail.id);
        console.log("User Name : "+userdetail.name);
        console.log("User Email : "+userdetail.email);
    }catch(error){
        console.error("Something went wrong :", error)
    }

}
userDetailsWithTryAndCatch(1.5)

// 4. Async Arrow Function

const fetchposts = async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = res.json();
    return posts;
}
fetchposts().then(posts=>console.log(posts[0].title));

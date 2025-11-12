# What is a callback function?
A function which is passed as an argument is called the callback funtion.
Example:

```javascript
function sumfun(a,b){
    return a+b;
}

function calculator(num1, num2, callbackOperation){
    return callbackOperation(num1,num2);
}

const result = calculator(5,4,sumfun)
console.log(result)

```

# What is the Asynchronous in Javascript?

Functions running in parallel with other functions are called asynchronous

A good example is JavaScript setTimeout()

```javascript
setInterval(myFunction, 1000);

function myFunction() {
  let d = new Date();
  document.getElementById("demo").innerHTML=
  d.getHours() + ":" +
  d.getMinutes() + ":" +
  d.getSeconds();
}

```

Note:
Callback Alternatives
With asynchronous programming, JavaScript programs can start long-running tasks, and continue running other tasks in parallel.

But, asynchronus programmes are difficult to write and difficult to debug.

Because of this, most modern asynchronous JavaScript methods don't use callbacks. Instead, in JavaScript, asynchronous programming is solved using **Promises** instead.


What is promises?
"Producing code" is code that can take some time

"Consuming code" is code that must wait for the result

A Promise is an Object that links Producing code and Consuming code

A Promise in JavaScript is an object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
Think of a promise as a “promise to give you a value later.”

There are three possible states of a Promise:

- Pending – The initial state. The operation hasn’t completed yet.
- Fulfilled – The operation completed successfully, and a value is available.
- Rejected – The operation failed, and a reason (error) is available.

Creating a Promise - You create a promise using the Promise constructor:

resolve(value) → moves the promise from pending → fulfilled
reject(error) → moves the promise from pending → rejected

Example :

```javascript

// Producing a code
const myPromise = new Promise(
    (resolve,reject)=>{
        let success = true; //for an example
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
})

```

Absolutely! Here’s a **concise, interview-friendly note** on **callback hell** that you can quickly revise:

---

# **Callback Hell **

**Definition:**
Callback hell occurs when multiple asynchronous operations are nested inside each other, creating hard-to-read and hard-to-maintain code.

**Problem Symptoms:**

* Deeply nested code → looks like a pyramid/“Christmas tree”
* Difficult to read & debug
* Error handling becomes messy
* Poor maintainability

**Example of Callback Hell:**

```javascript
loginUser(username, password, function(user) {
    getUserProfile(user.id, function(profile) {
        getUserPosts(profile.id, function(posts) {
            getPostComments(posts[0].id, function(comments) {
                console.log(comments);
            });
        });
    });
});
```

**Why It Happens:**

* Asynchronous operations depend on the results of previous operations
* Using plain callbacks without modern techniques

**How to Avoid:**

1. **Use Promises**

```javascript
loginUser(username, password)
    .then(user => getUserProfile(user.id))
    .then(profile => getUserPosts(profile.id))
    .then(posts => getPostComments(posts[0].id))
    .then(comments => console.log(comments))
    .catch(err => console.error(err));
```

2. **Use Async/Await** (cleanest)

```javascript
async function showComments() {
    try {
        const user = await loginUser(username, password);
        const profile = await getUserProfile(user.id);
        const posts = await getUserPosts(profile.id);
        const comments = await getPostComments(posts[0].id);
        console.log(comments);
    } catch (error) {
        console.error(error);
    }
}
```

**Key Points to Remember in Interviews:**

* **Callback hell = nested callbacks**
* Leads to **messy code & hard error handling**
* **Solutions:** Promises or async/await
* **Pro tip:** Always handle errors in async code

---

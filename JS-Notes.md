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

# What is an async function?

An async function is a special kind of function that always returns a Promise.
Inside it, you can use the await keyword to pause execution until a Promise resolves.

```javascript
async function greet() {
  return "Hello, world!";
}

greet().then(message => console.log(message)); 
// Output: Hello, world!

```
Even though greet() looks like it returns a string, it actually returns a Promise that resolves to "Hello, world!".



# Javascript Array, array of object, object and JSON

```
[
  {
    "userId": 10,
    "id": 100,
    "title": "at nam consequatur ea labore ea harum",
    "body": "cupiditate quo est a modi nesciunt soluta\nipsa voluptas error itaque dicta in\nautem qui minus magnam et distinctio eum\naccusamus ratione error aut"
  },
  {
    userId: 2,
    id: 11,
    title: 'et ea vero quia laudantium autem',
    body: 'delectus reiciendis molestiae occaecati non minima eveniet qui voluptatibus\n' +
      'accusamus in eum beatae sit\n' +
      'vel qui neque voluptates ut commodi qui incidunt\n' +
      'ut animi commodi'
  },
  {
    userId: 3,
    id: 21,
    title: 'asperiores ea ipsam voluptatibus modi minima quia sint',
    body: 'repellat aliquid praesentium dolorem quo\n' +
      'sed totam minus non itaque\n' +
      'nihil labore molestiae sunt dolor eveniet hic recusandae veniam\n' +
      'tempora et tenetur expedita sunt'
  }
]
```


#  JavaScript: Array, Array of Objects, Object, and JSON + CRUD : [NOTES]


---

##  1. Array

An **Array** is an *ordered list* of values.  
Each element is stored at a numbered index, starting from **0**.

###  Example:
```js
const fruits = ['apple', 'banana', 'cherry'];
```
Accessing Data (Read):
```js
console.log(fruits[0]); // "apple"
```
Create / Add Elements:
```js
fruits.push('mango');       // Add to end
fruits.unshift('grape');    // Add to start
fruits.splice(2, 0, 'kiwi'); // Add at index 2
```
Update Elements:
```js
fruits[1] = 'blueberry';    // Modify element at index 1
```
Delete Elements:
```js
fruits.pop();         // Remove last element
fruits.shift();       // Remove first element
fruits.splice(1, 1);  // Remove 1 element at index 1
```
## 2. Array of Objects
An **Array of Objects** is an array where **each element is an object**.
Example:
```js
const user =[
	{
		id:1,
		username:"mahaveer_dev",
		name: "Mahaveer Suryavanshi"
	},
	{
		id:2,
		username:"manish_dev",
		name: "Manish Mahto"
	}
]
```
Read:
for that we use the array index and object's attributes
```js
// suppose i want to print the name of the user whose id=1
console.log(user[0].name);//Mahaveer Suryavanshi
// Print all the data in the array of objects
user.forEach(u=>{
	console.log(u.id,u.username,u.name);
})
```
Create / Add
```js
user.push({
id:3,
username:"Vikash_404",
})//if incase i dont add name then it will not give any error just add a placeholder for that attribute undefined.
```
Update:
```js
users[1].name = 'Mahaveer';       // Update existing user
users.find(u => u.id === 1).username="surya_mahaveer"; // Update using condition
```
Delete:
```js
users.splice(0, 1); // Remove first user
// Or by condition
const index = users.findIndex(u => u.id === 2);
if(index !== -1) users.splice(index, 1);

```

## 3. Object
An **Object** is a collection of **key–value pairs**.

###  Example:

```js
const user = { id: 1, name: 'Mahaveer', age: 23};
```
Read:
```js
console.log(user.name);     // "Mahaveer"
console.log(user['age']);   // 23
```
Create / Add Property:
```js
user.city = 'Varanasi';
user['country'] = 'India';
```
Update Property:
```js
user.age = 26;
user['name'] = 'Mahaveer Suryavanshi';
```
Delete Property:
```js
delete user.city;
delete user['country'];
```
## 4. JSON (JavaScript Object Notation)
**JSON** is a **string format** used to exchange data.  
It must be converted into a JS object to perform CRUD operations.
Example:
```js
const jsonString = '{"id":1,"name":"Alice","age":25}';
//Convert JSON → Object:
const obj = JSON.parse(jsonString);
```

Note:
```js
const originalObj = { name: "Bob", hobbies: ["reading", "gaming"] };

// Convert object to JSON string
const jsonString = JSON.stringify(originalObj);
console.log(jsonString); 
// '{"name":"Bob","hobbies":["reading","gaming"]}'

// Convert JSON string back to object
const parsedObj = JSON.parse(jsonString);
console.log(parsedObj.hobbies[1]); 
// 'gaming'
```
Read:
```js
console.log(obj.name);
``

Create / Add Property:
```js
obj.city = 'Delhi';
```
Update Property:
```js
obj.age = 26;
```
Delete Property:
```js
delete obj.age;
```
Convert Object → JSON:
```js
const newJson = JSON.stringify(obj);
console.log(newJson); 
```
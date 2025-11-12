// callback hell occurs when multiple nested callbacksf exists.callback

// What is callback hell?

// Callback hell occurs when you have many nested callbacks, usually because each operation depends on the previous one. The code ends up looking like a pyramid or a “Christmas tree”, making it hard to read, debug, and maintain.

// loginUser(username,password,function(user){
//     getUserProfile(user.id, function(profile){
//         getUserPosts(profile.id, function(posts){
//             getPostComments(posts[0].id, function(comments){
//                 console.log(comments);
//             }
//         });
//     });

// });

// Notice how each function is nested inside the previous callback. This creates:

// - Poor readability: It’s hard to follow the flow.
// - Error handling nightmares: Handling errors at each level becomes messy.
// - Difficult to maintain: Adding more steps makes it worse.


// Why does callback hell happen?

// It usually happens when:

// - You have asynchronous operations that depend on the result of previous operations.

// - You try to handle everything using nested callbacks instead of newer patterns like Promises or async/await.

// How to avoid it?

// Modern JavaScript offers several ways:

// 1) User Promises

// loginUser(username,password)
//     .then(user=>getUserProfile(user.id))
//     .then(profile=>getUserPosts(profile.id))
//     .then(posts=>getPostComments(posts[0].id))
//     .then(comments=>console.log(comments))
//     .catch(error => console.error(error))

// 2) Use async/await(cleanest)

// async function showComment(){
//     try{
//         const user = await loginUser(username,password);
//         const profile = await getUserProfile(user.id);
//         const posts = await getUserPosts(profile.id)
//         const comments = await getPostComments(posts[0].id);
//         console.log(comments);
//     }catch(error){
//         console.log(error);
//     }
// }

// we'll solve the problem of callback hell using the async/await 
// Simulated asynchronous functions
function loginUser(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => resolve({ id: 1, name: username }), 1000);
    });
}

function getUserProfile(userId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve({ id: userId, profile: "Developer" }), 1000);
    });
}

function getUserPosts(profileId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve([{ id: 101, content: "Hello World" }]), 1000);
    });
}

function getPostComments(postId) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(["Nice post!", "Well done!"]), 1000);
    });
}

// Async/Await usage
async function showComments() {
    try {
        const user = await loginUser("Alice", "password123");
        const profile = await getUserProfile(user.id);
        const posts = await getUserPosts(profile.id);
        const comments = await getPostComments(posts[0].id);
        console.log(comments);
    } catch (error) {
        console.error(error);
    }
}

showComments();

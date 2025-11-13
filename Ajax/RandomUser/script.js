console.log('working')
async function loadData(){
    let container = document.getElementById('user-container');
    container.innerHTML="<p>Loading ..</p>";

    try{
        const response = await fetch('https://randomuser.me/api/');
        if(!response.ok) throw new Error("Network Response was not okay");

        const userdata = await response.json();
        const user = userdata.results[0];
        console.log(userdata)
        console.log("This is user data")
        console.log(user)
        container.innerHTML = `
                            <img src="${user.picture.large}" alt="User Picture" style="border-radius: 50%; width: 100px;">
                            <h3>${user.name.first} ${user.name.last}</h3>
                            <p><strong>Email:</strong> ${user.email}</p>
                            <p><strong>Location:</strong> ${user.location.city}, ${user.location.country}</p>`;
    }catch(error){
        container.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    }
}
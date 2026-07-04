let search = document.getElementById("search")
let list = document.getElementById("list")

let users = []

async function getUsers(){
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/users")
        console.log(response);
        users = await response.json()
        console.log(users);
        
        renderData(users)
        
    }
    catch(error){
        console.error('Xatolik',error);
        
    }
    
}

function renderData(data){
    if(data.length === 0){
        list.innerHTML = `<h3>Natija topilmadi...</h3>`
        return
    }

    list.innerHTML = data.map((user)=> `<li>${user.name}</li>`).join("")
}
search.addEventListener('input',(e)=>{
    let text = e.target.value.toLowerCase()
    let filteredUsers = users.filter((user)=>
        user.username.toLowerCase().includes(text)
)
renderData(filteredUsers)

})

getUsers()

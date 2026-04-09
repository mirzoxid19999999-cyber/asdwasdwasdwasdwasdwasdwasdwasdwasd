const getuser = JSON.parse(localStorage.getItem("user"))
const userUI = document.getElementById("userNameDisplay")
const logoutBtn = document.getElementById("logoutBtn")
if(getuser){
    userUI.innerHTML = 
    `
    <h1 class=" font-bold">Ism: | | ${getuser.fullname} | | </h1>
    <strong>Coin: - - ${getuser.coin} - - </strong>
    <p  class=" font-bold">Group: | | ${getuser.group} | | </p>
    `
}else{
    window.location.href = "./index.html"
}
logoutBtn.addEventListener("click" , () => {
    localStorage.removeItem("user")
    window.location.href = "./index.html"
})


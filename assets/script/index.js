// DOM = Documnet Object Model 


// console.log(document.getElementById("click").innerText );
// console.log(document.getElementById("click").innerHTML );


// function clickme(){
    // alert("hi")
    // document.getElementById("click").innerText="harshini"
    // document.getElementsByTagName("button")[3].innerText="harshini"
// }

// function lighttheme(){
//     document.body.style.backgroundColor = "white"
//     document.getElementById("para").style.color = "black"
// }

// function darktheme(){
//     document.body.style.backgroundColor = "black"
//     document.getElementById("para").style.color = "white"

// }


// JSON = Javascript object notation 

let products = [
     {id:1,name:"samsung 1",price:90900,image:"./images/samsung.png"},
     {id:2,name:"samsung 2",price:80900,image:"./images/samsung.png"},
     {id:3,name:"samsung 3",price:70900,image:"./images/samsung.png"},
     {id:3,name:"samsung 3",price:70900,image:"./images/samsung.png"},
     {id:3,name:"samsung 3",price:70900,image:"./images/samsung.png"},
     {id:3,name:"samsung 3",price:70900,image:"./images/samsung.png"},
     {id:3,name:"samsung 3",price:70900,image:"./images/samsung.png"},
     {id:3,name:"samsung 3",price:70900,image:"./images/samsung.png"}, 

]





function signupFun(e){
    e.preventDefault()
    let username = document.getElementById("username").value
    let useremail = document.getElementById("useremail").value
    let userpass = document.getElementById("userpass").value
    console.log(username ," " ,useremail ," " , " ",userpass);


    localStorage.setItem("user",username)
    localStorage.setItem("email",useremail)
    localStorage.setItem("password",userpass)
    

    window.location.href = "../index.html"
}



function loginFun(e){
    e.preventDefault()

    let useremail = document.getElementById("useremail").value
    let password = document.getElementById("password").value

    let registeredEmail = localStorage.getItem("email")
    let registeredPass = localStorage.getItem("password")

    if(useremail == registeredEmail && password == registeredPass ){
         window.location.href = "./assets/about.html"
    }
    else{
        alert("invalid data")
    }

}


function showData(){
    let data = ""
    products.map((value)=>(
        data += `
         <div class="col-lg-4">
            <div class="card">
            <img src="${value.image}" height="200px" width="100%" alt="">
                <div class="card-body">
                    <span>name :${value.name} </span>
                    <span>price : ${value.price}</span>
                </div>
            </div>
        </div>
        `
    ))

    document.getElementById("showData").innerHTML = data
}
showData()

// let data = "mahes"
// console.log(data.toUpperCase());



document.getElementById("spantag").innerText += "am"
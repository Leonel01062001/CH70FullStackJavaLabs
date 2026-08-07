// Make

const alertaBurger = () =>{
    alert("ITS BURGERTIME");
}

const logBurger = () =>{
    console.log("Someone click on BURGER TOWN!");
}

const turnRed = () =>{
    if (document.getElementById("burgerHL").style.color === "red") {
        document.getElementById("burgerHL").style.color = "black";
    }else{
        document.getElementById("burgerHL").style.color = "red";        
    }

}
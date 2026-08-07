document.getElementById("red").innerHTML = "GoodBye"

document.getElementById("title").style.color = "orange";

document.getElementById("clickable").addEventListener("click", () => {
    if (document.getElementById("clickable").style.color === "brown") {
        document.getElementById("clickable").style.color = "black"
    } else{
        document.getElementById("clickable").style.color = "brown"
    }
})

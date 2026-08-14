const sectionCon = document.getElementById("container");
const secondItems = document.querySelectorAll(".second");
const thirdItemInsideOl = document.querySelector("ol li.third");

//sectionCon.innerText = "Hello!"

const footer = document.querySelector(".footer");
footer.classList.add("main");
footer.classList.remove("main");

const newLi = document.createElement("li");
newLi.innerText = "four";

const ul = document.querySelector("ul");
ul.append(newLi);
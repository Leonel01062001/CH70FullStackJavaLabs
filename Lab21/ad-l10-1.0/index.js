const itemsContainer = document.querySelector("#list-items")

function addItem(item) {
  const colourCard = document.createElement("section")
  colourCard.className = "card w-75"
  itemsContainer.append(colourCard)

  const colourCardBody = document.createElement("article")
  colourCardBody.className = "card-body"
  colourCard.append(colourCardBody)

  const colourCardTitle = document.createElement("h5")
  colourCardTitle.className = "card-title"
  colourCardTitle.innerText = item.name
  colourCardBody.append(colourCardTitle)

  const colourCardText = document.createElement("p")
  colourCardText.className = "card-text"
  colourCardText.innerText = item.hex
  colourCardBody.append(colourCardText)

  const colourCardColour = document.createElement("figure")
  colourCardColour.style = "background-color: " + item.hex + ";"
  colourCardColour.innerText = item.hex
  colourCardBody.append(colourCardColour)

  const colourCardBreak = document.createElement("br")
  itemsContainer.append(colourCardBreak)
}

function fetchColorsList() {
  fetch("https://api.color.pizza/v1/names/?name=black").then(function(response) {
    return response.json();
  }).then(function(data){
    console.log(data.colors);
    const colorList = data.colors;

    localStorage.setItem("colorsList", JSON.stringify(colorList));

    for (let i = 0; i < colorList.length; i++) {
      addItem(colorList[i]);
      
    }
  })
}

function loadColorsFromStorage() {
    const savedColors = localStorage.getItem("colorsList");
  
    if (savedColors === null) {
      fetchColorsList();
      return;
    }
    const colorList = JSON.parse(savedColors);
  
    for (let i = 0; i < colorList.length; i++) {
      addItem(colorList[i]);
    }
}

function clearList() {
  itemsContainer.innerHTML = "";
  localStorage.removeItem("colorsList");
}

function reloadColors() {
  itemsContainer.innerHTML = "";
  fetchColorsList();
}

const clearButton = document.getElementById("clearButton");
const loadButton = document.getElementById("loadButton");

clearButton.addEventListener("click", clearList);
loadButton.addEventListener("click", reloadColors);

loadColorsFromStorage()
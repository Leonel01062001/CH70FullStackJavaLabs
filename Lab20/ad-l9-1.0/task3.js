const anchors = document.querySelectorAll("a");

const btn = document.getElementById("contador");
btn.addEventListener("click", ()=>{
    const numAnchor = anchors.length;
    const firstAnchor = anchors[0].innerHTML;
    const lastAnchor = anchors[anchors.length-1].innerHTML;

    alert(`Hay ${numAnchor} links, el primero es ${firstAnchor} y el ultimo ${lastAnchor}`);
});
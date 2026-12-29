let container=document.querySelector(".container");
let gridbutton=document.getElementById("submit");
let clearGridButton=document.getElementById("clear");
let gridwidth=document.getElementById("width-range");
let gridheight=document.getElementById("height-range");
let colorbutton=document.getElementById("colorinput");
let erasebutton=document.getElementById("erase");
let paintbutton=document.getElementById("paint");
let widthvalue=document.getElementById("width-value");
let heightvalue=document.getElementById("height-value");
let CurrentMode="paint";
let isDrawing=false;
let undo=[];
let redo=[];
gridwidth.addEventListener("input",function(){
    widthvalue.textContent=gridwidth.value;
});
gridheight.addEventListener("input",function(){
    heightvalue.textContent=gridheight.value;
});
function createGrid(){
    let width=Number(gridwidth.value);
    let height=Number(gridheight.value);
    container.innerHTML="";
    container.style.gridTemplateColumns= `repeat(${width}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${height}, 1fr)`;
    for(let i=0; i<width*height; i++){
        let cell=document.createElement("div");
        cell.classList.add("cell");
        cell.style.backgroundColor="white";
        cell.addEventListener("pointerdown",function(event){
            event.preventDefault();
            isDrawing=true;
            draw(cell);
        });
        cell.addEventListener("pointerenter",function(){
            if(isDrawing){
                draw(cell);
            }
        });
        container.appendChild(cell);
    }
}
function draw(cell){
    if(CurrentMode ==="paint"){
        cell.style.backgroundColor=colorbutton.value;        
    }else if(CurrentMode==="erase"){
        cell.style.backgroundColor="white";
    }
}
window.addEventListener("pointerup",function(){
    isDrawing=false;
});
gridbutton.addEventListener("click",function(){
    createGrid();
});
clearGridButton.addEventListener("click",function(){
    let cells=document.querySelectorAll(".cell");
    cells.forEach(function(cell){
        cell.style.backgroundColor="white"
    });
});
erasebutton.addEventListener("click",function(){
    CurrentMode="erase";
});
paintbutton.addEventListener("click",function(){
    CurrentMode="paint";
});
createGrid();
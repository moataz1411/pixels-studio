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
let undobutton=document.getElementById("undo");
let redobutton=document.getElementById("redo")
let undofunc=[];
let redofunc=[];
gridwidth.addEventListener("input",function(){
    widthvalue.textContent=gridwidth.value;
});
gridheight.addEventListener("input",function(){
    heightvalue.textContent=gridheight.value;
});
let audiocue=new Audio("my voice.mp3")
function playsound(){
    audiocue.currentTime=0;
    audiocue.play();
}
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
            savestate();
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
    saveToLocalStorage();
}
function savestate(){
    let cells=document.querySelectorAll(".cell");
    let currentstate=Array.from(cells).map(function(cell){
        return cell.style.backgroundColor;
    });
    undofunc.push(currentstate);
    redofunc=[];
}
function undo(){
    if(undofunc.length===0){
        return;
    }
    let cells=document.querySelectorAll(".cell");
    let currentstate=Array.from(cells).map(function(cell){
        return cell.style.backgroundColor;
    });
    redofunc.push(currentstate);
    let previousstate=undofunc.pop();
    cells.forEach(function(cell,index){
        cell.style.backgroundColor=previousstate[index];
    });
}
function redo(){
    if(redofunc.length===0){
        return;
    }
    let cells=document.querySelectorAll(".cell");
    let currentstate=Array.from(cells).map(function(cell){
        return cell.style.backgroundColor;
    });
    undofunc.push(currentstate);
    let nextstate=redofunc.pop();
    cells.forEach(function(cell,index){
        cell.style.backgroundColor=nextstate[index];
    });
}
window.addEventListener("pointerup",function(){
    isDrawing=false;
});
gridbutton.addEventListener("click",function(){
    createGrid();
    undofunc=[];
    redofunc=[];
    saveToLocalStorage();
    playsound();
});
clearGridButton.addEventListener("click",function(){
    savestate();
    let cells=document.querySelectorAll(".cell");
    cells.forEach(function(cell){
        cell.style.backgroundColor="white"
    });
    saveToLocalStorage();
    playsound();
});
erasebutton.addEventListener("click",function(){
    CurrentMode="erase";
    playsound();
});
paintbutton.addEventListener("click",function(){
    CurrentMode="paint";
    playsound();
});
undobutton.addEventListener("click",function(){
    undo();
    saveToLocalStorage();
    playsound();
});
redobutton.addEventListener("click",function(){
    redo();
    saveToLocalStorage();
    playsound();
});
function saveToLocalStorage(){
    let cells=document.querySelectorAll(".cell");
    let griddata=Array.from(cells).map(function(cell){
        return cell.style.backgroundColor;
    });
    localStorage.setItem("pixelart",JSON.stringify(griddata));
    localStorage.setItem("gridwidth",gridwidth.value);
    localStorage.setItem("gridheight",gridheight.value);
    localStorage.setItem("color",colorbutton.value);
}
function loadFromLocalStorage(){
    let savewidth=localStorage.getItem("gridwidth");
    let saveheight=localStorage.getItem("gridheight");
    let savecolor=localStorage.getItem("color");
    let saveart=localStorage.getItem("pixelart");
    if(savewidth && saveheight){
        gridwidth.value=savewidth;
        gridheight.value=saveheight;
        widthvalue.textContent=savewidth;
        heightvalue.textContent=saveheight;
    }
    if(savecolor){
        colorbutton.value=savecolor;
    }
    createGrid();
    if(saveart){
        let pixelart=JSON.parse(saveart);
        let cells=document.querySelectorAll(".cell");
         if(pixelart.length===cells.length){
            cells.forEach(function(cell,index){
                cell.style.backgroundColor=pixelart[index];
    });
         }
        }
    }
    loadFromLocalStorage();
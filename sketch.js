let storeDelete = [];
const clear = document.createElement('button');
const OriginalSize = 16 * 16;
const sketch_Container = document.querySelector('.sketch-container');
for(let i = 0; i< OriginalSize; i++){
    const Div = document.createElement("div");
    Div.style.border = '2px solid black';
    Div.style.width = "3.0vw";
    Div.style.height = "3.0vh";
    sketch_Container.style.display = 'flex';
    sketch_Container.style.justifyContent = "center";
    sketch_Container.style.display = 'grid';
    sketch_Container.style.gridTemplateColumns = 'repeat(16, 0fr)';
    sketch_Container.appendChild(Div)

let color = false;
    sketch_Container.addEventListener('mousedown', ()=>{
        color = true;
    });
    sketch_Container.addEventListener('mouseup', () =>{
        color = false;
    });
    sketch_Container.addEventListener('mouseleave', ()=>{
        color = false;
    });

    Div.addEventListener('dragstart', (e)=>{
        e.preventDefault();
    });

    Div.addEventListener('mouseenter', (e)=>{
    if(color && e.target.tagName === "DIV"){
        Div.style.backgroundColor = "black";
        storeDelete.push(e.target);
    }
});
const btn = document.querySelectorAll('.btns');
btn.forEach(button => button.addEventListener('click', ()=>{
    Div.addEventListener('mouseenter', (e)=>{
    if(color && e.target.tagName === "DIV" && button.value == "red"){
        Div.style.backgroundColor = "red";
        storeDelete.push(e.target);
    }else if(color && e.target.tagName === "DIV" && button.value == "blue"){
        Div.style.backgroundColor = "blue";
    }else if(color && e.target.tagName === "DIV" && button.value == "gray"){
        Div.style.backgroundColor = "gray";
    }else if(color && e.target.tagName === "DIV" && button.value == "normal"){
        Div.style.backgroundColor = "black";
    }
});
}));

Div.addEventListener('click', (e)=>{
    if(e.target.tagName === "DIV"){
        Div.style.backgroundColor = "black";
        storeDelete.push(e.target);
        console.log(storeDelete)
    }
});
const btns = document.querySelectorAll('.btns');
btns.forEach( button => button.addEventListener('click', ()=>{
Div.addEventListener('click', (e)=>{
    if( button.value === "red"  && e.target.tagName === "DIV"){
        Div.style.backgroundColor = "red";
        storeDelete.push(e.target);
    }else if(button.value === "blue" && e.target.tagName === "DIV"){
        Div.style.backgroundColor = "blue";
    }else if(button.value === "gray" && e.target.tagName === "DIV"){
        Div.style.backgroundColor = "gray";
    }else if(button.value === "normal" && e.target.tagName === "DIV"){
        Div.style.backgroundColor = "black";
    }
});
}));


const col = document.querySelector('.colors');
col.appendChild(clear)
clear.textContent = "Clear"
clear.addEventListener('click', ()=>{
storeDelete = [];
Div.style.backgroundColor = "white";

});
}

const del_btn = document.querySelector('.btn-delete');
const  btn_del = document.createElement('button');
btn_del.style.width = "auto";
btn_del.style.height = "auto";
btn_del.textContent = "Undo";
del_btn.appendChild(btn_del)
btn_del.addEventListener('click', ()=>{
    if(storeDelete.length > 0){
        const LastDiv = storeDelete.pop();
        LastDiv.style.backgroundColor = "white";
    }
});
const sketchSize = document.querySelector('.sketch-btn');
const sketchCreate = document.querySelector('.sketch-create');
const row = document.querySelector('.row');
const column = document.querySelector('.column');

sketchSize.addEventListener('click', ()=>{
let Row = row.value.trim();
let Column = column.value.trim();
if(Row >=65 && Column >= 65){
    Row = 16;
    Column = 16;
    alert(" The size limit is 64 by 64 of Squares Only Thankyou");
}
if(Row <= 0 && Column <=0){
    Row = 16;
    Column = 16;
    alert("Invalid Inputs");
}

const calculate = Row * Column;
sketchCreate.innerHTML = "";
sketchCreate.style.display = 'flex';
sketchCreate.style.justifyContent = "center";
sketchCreate.style.display = 'grid';
sketchCreate.style.gridTemplateColumns = `repeat(${Row && Column},0fr)`;
for(let i = 0; i<calculate; i++){
const newDiv = document.createElement('div');
newDiv.style.border = '2px solid black';
newDiv.style.width = "3.0vw";
newDiv.style.height = "3.0vh";
sketchCreate.appendChild(newDiv)

let color = false;
sketchCreate.addEventListener('mousedown', ()=>{
    color = true;
});
sketchCreate.addEventListener('mouseup', ()=>{
    color = false;
});
sketchCreate.addEventListener('mouseleave', ()=>{
    color = false;
});

newDiv.addEventListener('dragstart', (e) =>{
    e.preventDefault();
});


newDiv.addEventListener('mouseenter', (e)=>{
    if(color && e.target.tagName === "DIV"){
        newDiv.style.backgroundColor = "black";
        storeDelete.push(e.target);
    }
});
const btn = document.querySelectorAll('.btns');
btn.forEach(button => button.addEventListener('click', ()=>{
    newDiv.addEventListener('mouseenter', (e)=>{
    if(color && e.target.tagName === "DIV" && button.value == "red"){
        newDiv.style.backgroundColor = "red";
        storeDelete.push(e.target);
    }else if(color && e.target.tagName === "DIV" && button.value == "blue"){
        newDiv.style.backgroundColor = "blue";
    }else if(color && e.target.tagName === "DIV" && button.value == "gray"){
        newDiv.style.backgroundColor = "gray";
    }else if(color && e.target.tagName === "DIV" && button.value == "normal"){
        newDiv.style.backgroundColor = "black";
    }
});
}));

newDiv.addEventListener('click', (e)=>{
    if(e.target.tagName === "DIV"){
        newDiv.style.backgroundColor = "black";
        storeDelete.push(e.target);
    }
});
const btns = document.querySelectorAll('.btns');
btns.forEach( button => button.addEventListener('click', ()=>{
newDiv.addEventListener('click', (e)=>{
    if( button.value === "red"  && e.target.tagName === "DIV"){
        newDiv.style.backgroundColor = "red";
        storeDelete.push(e.target);
    }else if(button.value === "blue" && e.target.tagName === "DIV"){
        newDiv.style.backgroundColor = "blue";
    }else if(button.value === "gray" && e.target.tagName === "DIV"){
        newDiv.style.backgroundColor = "gray";
    }else if(button.value === "normal" && e.target.tagName === "DIV"){
        newDiv.style.backgroundColor = "black";
    }
});
}));
const col = document.querySelector('.colors');
col.appendChild(clear)
clear.textContent = "Clear"
clear.addEventListener('click', ()=>{
    storeDelete = [];
    newDiv.style.backgroundColor = "white";
});
}
sketch_Container.style.display = "none";
});


const btns = document.querySelectorAll('.btns');
btns.forEach( button => button.addEventListener('click', ()=>{
    alert(`Change Color to ${button.value}`)
}));


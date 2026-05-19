let screen = document.getElementById("screen");

function addValue(value){
    screen.value += value;
}

function clearScreen(){
    screen.value = "";
}

function deleteOne(){
    screen.value = screen.value.slice(0,-1);
}

function calculateAnswer(){

    try{
        screen.value = eval(screen.value);
    }

    catch{
        screen.value = "Error";
    }
}

document.addEventListener("keydown", function(event){

    let key = event.key;

    if(!isNaN(key) || ["+","-","*","/","."].includes(key)){
        addValue(key);
    }

    else if(key === "Enter"){
        calculateAnswer();
    }

    else if(key === "Backspace"){
        deleteOne();
    }

    else if(key === "Escape"){
        clearScreen();
    }
});
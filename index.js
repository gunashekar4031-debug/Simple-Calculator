const display=document.getElementById("display");
function appendToDisplay(input){
    display.value+=input;



}
function calculate(){
    try{
    display.value=eval(display.value);
    }
    catch(error){
        display.value="ERROR";
    }

}
function clearDisplay(){
    display.value="";

}
function backspace(){
    if(display.value=="ERROR"){
        display.value="Press C"

    }
    else{
    display.value=display.value.slice(0,-1);
    }
}
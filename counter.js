let counter = 0
const display = document.getElementById("display");

function counterUp(){
    counter += 1;
    display.textContent = counter;

}

function counterDown(){
    counter -= 1
    display.textContent = counter
}
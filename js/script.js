const calutcontener = document.getElementById("cult_contener");
const displeyArea = document.getElementById("display_area");


function add(value) {
    displeyArea.textContent += value;
}


function clearAll() {
    displeyArea.textContent = "";
}



function del() {
    displeyArea.textContent = displeyArea.textContent.slice(0, -1);
}


function calculate() {
    try {
        displeyArea.textContent = eval(displeyArea.textContent);
    } catch (err) {
        displeyArea.textContent = "Error";
    }
}



calutcontener.addEventListener("click", (e) => {
    if (e.target.nodeName === "BUTTON") {

        const value = e.target.textContent;

        if (value === "CL") {
            clearAll();
        } 
        
        else if (value === "DL") {
            del();
        } 
        
        else if (value === "=") {
            calculate();
        } 
        
        else {
            add(value);
        }
    }
});
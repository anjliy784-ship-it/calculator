const display = document.getElementById("display");
const button = document.querySelectorAll("button");
const heading = document.getElementById("heading")
const btnC = document.getElementById("btn-c")
button.forEach(function(button){
    button.addEventListener("click" ,function(){
        let value = button.innerText;
if(value=== "C"){
    display.value =" "
}else if(value==="." && display.value.includes(".")){
    return
}

else if (value==="x^y"){
    display.value += "**";
}
else if (value==="DEL"){
    display.value = display.value.slice(0,-1);
}


else if(value==="="){
    try{
        display.value = eval(display.value);

    }
    catch{
        display.value="❌ Error😵" 
        
    }
    
}

else{
    display.value += value;
}
    heading.textContent ="You Clicked Modern Calculator! "
    });

});


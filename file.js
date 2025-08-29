let button = document.querySelector(".js-button");
button.addEventListener("click", changeColor);
function changeColor(){
    let red = Math.floor(Math.random()*256);
     let green = Math.floor(Math.random()*256);
      let blue = Math.floor(Math.random()*256);
      document.body.style.backgroundColor = `rgb(${red},${green},${blue})`
      console.log("hey");

}

let auto = document.querySelector('.auto-button');

auto.addEventListener('click', autoColor)

let isAuto = false;
let intervalId;
function autoColor(){
    if(!isAuto){
        intervalId = setInterval(changeColor,100);
        isAuto = true
    }else{
        
        clearInterval(intervalId)
        isAuto = false
    }
    if(auto.innerHTML == 'auto color'){
auto.classList.add('isAuto')
        auto.innerHTML = 'stop'
}else{
auto.classList.remove('isAuto')
        auto.innerHTML = 'auto color'
}

}


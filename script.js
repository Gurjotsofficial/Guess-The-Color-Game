const colorCodeContainer = document.getElementById("color-code")
const colorOptionsContainer = document.getElementById("options-container")
let gameScore = document.getElementById('score');
let randomColor = null
let Score = 0;

function generateRandomNumberBetween(min, max){
    return min + Math.floor( Math.random() * (max-min))
}

function generaterandomColorRGB(){
    const red = generateRandomNumberBetween(0,255);
    const green = generateRandomNumberBetween(0,255);
    const blue = generateRandomNumberBetween(0,255);
    return `rgb(${red}, ${green}, ${blue})`;
}

function incrementScore(){
    Score += 1; 
    gameScore.innerText = Score;
}

function validateResult(el){
    const selectedColor = el.target.style.backgroundColor;
    if(selectedColor === randomColor){
        incrementScore();
    }
    else{
        Score = 0;
    }

    window.localStorage.setItem("score", Score)
    startGame();

}

function startGame(){
    Score = Number(window.localStorage.getItem("score")) ?? 0;
    gameScore.innerText = Score;
    colorOptionsContainer.innerHTML = null;
    randomColor = generaterandomColorRGB();
    colorCodeContainer.innerText = randomColor;

    const ansIndex = generateRandomNumberBetween(0,5);

    for(let i = 0; i<6; i++){
        const div = document.createElement("div");
        div.addEventListener("click", validateResult)
        div.style.backgroundColor = i=== ansIndex? randomColor: generaterandomColorRGB();
        colorOptionsContainer.append(div)
    }
}

window.addEventListener('load', startGame());
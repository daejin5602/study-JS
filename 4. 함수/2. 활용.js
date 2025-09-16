// calculateArea
function calculateArea(radius){
    const pi = 3.14;
    return pi * radius * radius;
};

let area1 = calculateArea(5);
let area2 = calculateArea(8);
let area3 = calculateArea(10);

console.log("Area of a circle: ",area1);
console.log("Area of a circle: ",area2);
console.log("Area of a circle: ",area3);

// filterShortWords
let filterShortWords = (wordsArray) => {
    let result = [];
    for(let i = 0; i < wordsArray.length; i++){
        if(wordsArray[i].length <= 5){
            result.push(wordsArray[i])
        }
    }
    return result
};

const fruits = ["apple", "banana", "kiwi", "orange", "grapes", "pear"];

const shortFruits = filterShortWords(fruits);
console.log("길이가 5 이하인 단어들: ",shortFruits);



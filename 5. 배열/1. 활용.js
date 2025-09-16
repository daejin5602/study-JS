// const numbers = [1,2,3,4,5,6,7,8,9,10];
// const evenNumbers = numbers.filter(number => number % 2 === 0); 

// filter 설명 ↓
const numbers = [1,2,3,4,5,6,7,8,9,10];
const filtering = () => {
    filterArray = [];

    for(let i = 0; i < arr.length; i++){
        if(arr[i] % 2 ===0){
            filterArray.push(arr[i])
        }
    }
    return filterArray
}
const evenNumbers2 = filtering(numbers)
console.log(evenNumber2);

// filter 활용
const fruits = ["apple","banana","orange","kiwi","grapes"];

const shortFruits = fruits.filter(fruit => fruit.length <= 5);

console.log("길이가 5 이하인 단어들 :",shortFruits);
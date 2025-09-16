// 객체 기본 개념
const person = {
    name: "John",
    age: 30,
    job: "Developer"
};

console.log("name: ",person.name);
console.log("age: ",person.age);
console.log("job: ",person.job);

// 객체 예시
const student = {
    name: "Craftsman",
    age: 19,
    major: "Computer Science",
    grades: [85,90,78,95],
    calculateAverage : function(){
        const sum = this.grades.reduce((total,grade) => total + grade, 0); // reduce(순회,누적 => 결과값 반환)
        return sum / this.grades.length;
    }
};

console.log("name:",student.name);
console.log("age:",student.age);
console.log("major:",student.major);
console.log("Average grade:",student.calculateAverage());


let id =0;
let name= "";
let course= "";
let marks= 0;
class Student{
    constructor(id, name, course, marks){
        this.id= id;
        this.name= name;
        this.course= course;
        this.marks = marks;
    }
    getDetails(){
        return `ID: ${this.id}, Name: ${this.name}, Course: ${this.course}, Marks: ${this.marks}`
    }
}
const students = [
    new Student(1,"Rakib","CSE", 72),
    new Student(2,"Rima","EEE", 60),
    new Student(3,"Tanisha","ECE", 56),
    new Student(4,"Sahar","BTE", 88),
    new Student(5,"Siam","BBA", 95),
];
const studentsName = students.map(Student=> Student.name);
console.log("Student Names:", studentsName);

const highMarks= students.filter(Student => Student.marks > 70);
console.log("Students with marks above 70: ");
highMarks.forEach(Student=> console.log(Student.getDetails()));

console.log("All Student Details: ");
students.forEach(Student => 
    {
        console.log(Student.getDetails());
    });

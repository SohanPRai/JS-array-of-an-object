const students = [
 { id: 1, name: "Amit Sharma", age: 20, course: "Computer Science", marks: 85, feesPaid: true },
 { id: 2, name: "Priya Singh", age: 22, course: "Information Technology", marks: 92, feesPaid: false },
 { id: 3, name: "Ravi Kumar", age: 19, course: "Electronics", marks: 76, feesPaid: true },
 { id: 4, name: "Neha Verma", age: 21, course: "Mechanical", marks: 88, feesPaid: true },
 { id: 5, name: "Sohan Lal", age: 23, course: "Civil Engineering", marks: 65, feesPaid: false },
 { id: 6, name: "Anjali Mehta", age: 20, course: "Computer Science", marks: 95, feesPaid: true },
 { id: 7, name: "Vikas Gupta", age: 22, course: "Information Technology", marks: 58, feesPaid: false },
 { id: 8, name: "Pooja Mishra", age: 19, course: "Mechanical", marks: 80, feesPaid: true },
 { id: 9, name: "Rajesh Khanna", age: 21, course: "Electronics", marks: 70, feesPaid: false },
 { id: 10, name: "Sneha Kapoor", age: 22, course: "Civil Engineering", marks: 90, feesPaid: true }
];
const names =students.map(students=>students.name);
console.log(names);
const nc =students.map(students =>(
    {
        name:students.name,
        course:students.course,
    }
));
console.log(nc);
var r = students.map(student => student.marks);

r.forEach(marks => {
    if (marks >= 60) {
        console.log("pass");
    } else {
        console.log("fail");
    }
});

let s = students.map(student => `${student.name} - ${student.course}`);

console.log(s);
const m =students.map(student =>student.marks);
m.forEach(marks =>
{
    marks=marks+5;
console.log(marks);
}

);

let cs=students.filter(student =>student.course=="Computer Science");
console.log(cs);
let mr=students.filter(student =>student.marks>"80");
console.log(mr);
let fee=students.filter(student =>student.feesPaid==false);
console.log(fee);
let mar=students.filter(student => student.age>"20"&&student.marks>"70");
console.log(mar);
let cm=students.filter(student =>student.course=="Mechanical"&&student.marks<"85");
console.log(cm);

const tm = students.reduce((sum, student) => sum + student.marks, 0);
console.log( tm);
const am = tm / students.length;
console.log( am);

const fC = students.filter(student => student.feesPaid).length;
console.log( fC);
const highestMarks = students.reduce((max, student) => 
    student.marks > max ? student.marks : max, 0
);
console.log("Highest Marks:", highestMarks);


const groupedByCourse = students.reduce((groups, student) => {
    if (!groups[student.course]) {
        groups[student.course] = [];
    }
    groups[student.course].push(student);
    return groups;
}, {});
console.log("Grouped by Course:", groupedByCourse);
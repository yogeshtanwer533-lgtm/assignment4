
// (a) Declare student name and marks
let studentName = "Rahul Kumar";

let subject1 = 85;
let subject2 = 78;
let subject3 = 90;

// (b) Calculate total and percentage
let total = subject1 + subject2 + subject3;

let percentage = (total / 300) * 100;

// Display student result
console.log("Student Name: " + studentName);
console.log("Subject 1 Marks: " + subject1);
console.log("Subject 2 Marks: " + subject2);
console.log("Subject 3 Marks: " + subject3);

console.log("Total Marks: " + total + " / 300");
console.log("Percentage: " + percentage + "%");

// (c) Calculate grade using if-else
if (percentage >= 75) {
    console.log("Grade: A");
}
else if (percentage >= 60) {
    console.log("Grade: B");
}
else if (percentage >= 40) {
    console.log("Grade: C");
}
else {
    console.log("Grade: Fail");
}

// (d) Scholarship eligibility
if (percentage > 80 &&
    subject1 > 60 &&
    subject2 > 60 &&
    subject3 > 60) {

    console.log("Eligible for scholarship");
}
else {
    console.log("Not eligible for scholarship");
}

// (e) Print even numbers from 1 to 20 and calculate sum
let sum = 0;

console.log("Even numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {

    if (i % 2 == 0) {
        console.log(i);
        sum = sum + i;
    }

}

console.log("Sum of even numbers: " + sum);

// Q1:-Q1.Find Grades
// Your school has the following grading system based upon the marks (M) obtained by a student:
//  If M≤10, the grade will be E.
//  If 11≥M≤20, the grade will be D.
//  If 21≥M≤30, the grade will be C.
//  If 31≥M≤40, the grade will be B.
//  If 41≥M≤50, the grade will be A.
// Your friend will enter his marks out of 5050, and your task is to print his grades using a switch statement.
// Note: You have to complete findGrades function. No need to take any input.
// Input Format
// The first and the only line of the input contain an integer M, representing the marks that your friend will enter in the grading system.
// Output Format
// Return the grade obtained by your friend.
// Constraints
// 0≤M≤50
// Example
// Sample Input
// 1
// Sample Output
// E


solution:-

// let marks=parseInt(prompt("Enter marks out of 50"));
// switch (true){
//     case marks<=10: console.log("Grade:E");
//     break;
//     case marks<=20: console.log("Grade:D");
//     break;
//     case marks<=30: console.log("Grade:C");
//     break;
//     case marks<=40: console.log("Grade:B");
//     break;
//     case marks<=50:console.log("Grade:A");
//     break;
//     default: console.log("invalid input");    
    
// }


// Q2. Get Value
// You are provided with a table containing some characters and their corresponding values. Your task will be to find the value from the
// table corresponding to an input character and return it.
// | P or p - PrepBytes |
// | Z or z - Zenith |
// | E or e - Expert Coder |
// | D or d - Data Structure |
// Note: You have to complete getValue function. No need to take any input.
// Input Format
// The first and the only line of the input contain a character C, representing the character that you will get in input.
// Output Format
// Return the value corresponding to the input character.
// Constraints
// C will be one of the following characters: [P, p, Z, z, E, e, D, d].
// Example
// Sample Input
// E
// Sample Output
// Expert Coder

// solution:-

// let value=prompt("Enter value(only p,P,z,Z,E,e,d,D)");
// switch(true){
//     case value=="p" || value=="P":
//         console.log("PrepBytes");
//         break;
//     case value=="z"||value=="Z":
//         console.log("Zenith");
//         break;
//     case value=="e"||value=="E":
//         console.log("Expert Coder");
//         break;
//     case value=="d"||value=="D":
//         console.log("Data Structure");
//         break;
//     default:console.log("invalid input");

// }


// Q3. Find the maximum out of three numbers.
// Take three numbers and print the largest number among them if all of three are same print −1−1.
// Note: You have to complete Max_out_of_three. No need to take any input.
// Input Format
// The input contains three numbers A, B and C.
// Output Format
// Return the maximum number out of the three numbers as result.
// Constraints
// 1≤A, B, C≤10000
// Example
// Sample Input
// 2 5 4
// Sample Output
// 5

// solution:-

// let a=parseInt(prompt("Enter first number"));
// let b=parseInt(prompt("Enter second number"));
// let c=parseInt(prompt("Enter third number"));
// if(a>b){
//  if(a>c){
//     console.log(a +"is greater");
//  }
// }
// else if(b>c){
//     console.log(b +"is greater");

// }
// else{
//     console.log(c +"is greater");
// }


// Q4. Second Smallest
// You are given 33 distinct integers X, Y and Z and your task is to find and return the second smallest integer among the three provided
// integers.
// Note: You have to complete findSndSmallest function. No need to take any input.
// Input Format
// The first and the only line of the input contains three space-separated integers X, Y, and Z, denoting the integers among which you
// have to find the second smallest element.
// Output Format
// Return the second smallest integer among the three integers given to you.
// Constraints
// 1≤X, Y, Z≤500
// X! =Y! =, Y!=Z!=, X!=Z
// Example
// Sample Input
// 2 9 23
// Sample Output
// 9
// solution:-

// let a=parseInt(prompt("Enter first angle"));
// let b=parseInt(prompt("Enter second angle"));
// let c=parseInt(prompt("Enter third angle"));
// if(a>b&&a<c){
//     console.log("second smallest is "+a);
// }
// else if(b>a&&b<c){
//     console.log("second smallest is "+b);
// }
// else{
//     console.log("second smallest is"+c);
// }



// Q5. Check whether the triangle is Acute or Obtuse
// Write a program takes takes three angles and checks whether the triangle is acute or obtuse.
// Note: You have to complete Triangle_Check. No need to take any input
// Input Format
// The input contains three numbers A, B and C which denotes the angles of a triangle.
// Output Format
// Return the required result.
// Constraints
// 0≤A, B, C≤180
// Example
// Sample Input
// 60 100 20
// Sample Output
// obtuse
// solution:-

// let a=parseInt(prompt("Enter first angle"));
// let b=parseInt(prompt("Enter second angle"));
// let c=parseInt(prompt("Enter third angle"));
// let p=a*a;
// let q=b*b;
// let r=c*c;
// if((p+q)<r){
//     console.log("Acute triangle")
// }
// else{
//     console.log("Obtuse triangle");
// }

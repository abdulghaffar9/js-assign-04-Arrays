// JavaScript Array Assignments

// 1. Create an array of 3 student names and add one more using push().
//Solution
/*let students = ["abdul","ahmad","sajjad"];
console.log(students);
students.push("Sayeed");
console.log(students);
*/


// 2. Remove the last item from an array of fruits using pop().
//Solution
/*let fruitArr = ["aplle","banana","orange"];
console.log(fruitArr);
fruitArr.pop();
console.log(fruitArr);
*/



// 3. Add "Monday" to the beginning of a days array using unshift().
//Solution
/*let weekDays = ["sunday","tuesday","friday","thursday","saturday"];
console.log(weekDays);
weekDays.unshift("monday");
console.log(weekDays);
*/


// 4. Remove the first item from an array of colors using shift().
//Solution
/*let colorArr = ["red","blue","green","yellow","brown"];
console.log(colorArr);
colorArr.shift();
console.log(colorArr);
*/


// 5. Use splice() to insert "Math" and "Science" at index 2 of a subjects array.
//Solution
/*let subectArr = ["english","history","urdu"];
console.log(subectArr);
subectArr.splice(2,0,"math","science");
console.log(subectArr)
*/


// 6. Use splice() to remove 2 elements starting from index 1 of a cities array.
//Solution
/*let citiesArr = ["karachi","quetta","islamabad","sindh"];
console.log(citiesArr);
citiesArr.splice(1,2);
console.log(citiesArr);
*/


// 7. Use slice() to get the first 3 items from a countries array.
//Solution
/*let countriesArr = ["japan","germany","usa","canada","australia"];
console.log(countriesArr);
let firstThreeCountries = countriesArr.slice(0,3);
console.log(firstThreeCountries);
*/


// 8. Convert the string "apple,banana,mango" into an array using split().
//Solution
/*let fruitString = "apple,banana,mango";
let convertedString = fruitString.split(",");
console.log(convertedString);
*/


// 9. Join an array of characters ['J','S'] into a single string using join().
//Solution
/*let array = ["j","s"];
let joinedArr = array.join("");
console.log(array);
console.log(joinedArr);
*/


// 10. Combine two arrays ['pen','pencil'] and ['eraser','sharpener'] using
// concat().
//Solution
/*let stationeryArr = ["pen","pencil"];
let stationeryArr2 = ["eraser","sharpener"];
let combinedArr = stationeryArr.concat(stationeryArr2);
console.log(combinedArr);
*/


// 11. Sort an array of numbers [10, 5, 2, 8] using sort() (as strings).
//Solution
/*let num = [10,5,2,8];
let sortedArr = num.sort();
console.log(sortedArr);

let num2 = [1,9,3,7,5,6,4,8,2];
console.log(num2)
let sortedArr2 = num2.sort();
console.log(sortedArr2);
*/



// 12. Sort an array of names alphabetically using sort().
//Solution
/*let namesArr = ["hamid","zahid","abdul"];
let sortedNames = namesArr.sort();
console.log(namesArr);
console.log(sortedNames);
*/



// 13. Reverse the order of an array of numbers using reverse().
//Solution
/*let num2 = [1,9,3,7,5,6,4,8,2];
console.log(num2)
let reversedArr = num2.reverse();
console.log(reversedArr);
*/


// 14. Use indexOf() to find the index of "Blue" in a colors array.
//Solution
/*let colorArr = ["red","blue","green","yellow","brown"];
console.log(colorArr.indexOf("blue"));
*/


// 15. Add three new items to an empty array using push().
/*let arr = [];
console.log(arr);
arr.push("orange","apple","banana");
console.log(arr);
*/


// 16. Remove the middle item from an array of 5 numbers using splice().
//Solution
/*let numArr = [1,2,3,4,5];
console.log(numArr);
let middleItem = numArr.splice(2,1);
console.log(middleItem);
*/


// 17. Create a string "HTML CSS JavaScript" and convert it to an array using split().
//Solution
/*let webDev = "html css javascript";
console.log(webDev);
let newWebDev = webDev.split(" ");
console.log(newWebDev);
*/


// 18. Create an array ['a', 'b', 'c'], reverse it, then join it with - in between.
//Solution
/*let array = ['a', 'b', 'c'];
console.log(array);
let reverseArr = array.reverse();
let joinedArr = reverseArr.join("-");
console.log(reverseArr);
console.log(joinedArr);
*/




// 19. Check if "Karachi" exists in an array using indexOf() and show its index.
//Solution
/*let citiesArr = ["karachi","quetta","islamabad","sindh"];
console.log(citiesArr);
if(citiesArr.includes("karachi")){
    console.log(citiesArr.indexOf("karachi"))
}else{
    console.log("dont existt")
};
*/


// 20. Concatenate two arrays of even and odd numbers using concat() and then reverse
// them.
//Solution
let evenArr = [2,4,6,8];
let oddArr = [1,3,5,7,9];
let subArr = evenArr.concat(oddArr);
console.log(subArr);
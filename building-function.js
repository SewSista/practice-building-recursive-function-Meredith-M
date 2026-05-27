/*
Tasks
1. Write a function named reverseString that takes a string as input.
2. The function should:
○ Return the string itself if it contains only one character (base case).
○ Use recursion to reverse the string by concatenating the last character
of the string with the result of the recursive call on the remaining part
of the string (recursive case).
3. Test the function with various string inputs to verify its correctness.

Example Inputs and Outputs:
reverseString("hello"); // Outputs: "olleh"
reverseString("recursion"); // Outputs: "noisrucer"
reverseString("a"); // Outputs: "a"
reverseString(""); // Outputs: ""
*/


function reverseString(inputString) {
// base case
    if (inputString.length === 1) {   // adding the condition for the length to equal 1 for this output to run
        return inputString;
    }
// recursive case   return str[str.length - 1] + reverseString(str.slice(0, -1));
    return inputString[inputString.length - 1] + reverseString(inputString.slice(0, -1));
        //console.log(`I put my thing down, flip it and reverse it: "${inputString}"!`);
}
//reverseString("Abcd");

console.log(reverseString("Break Dance"));
console.log(reverseString("Hip Hop"));
console.log(reverseString("Boogie"));
console.log(reverseString("Disco"));
console.log(reverseString("Fly"));
console.log(reverseString("B"));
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
        console.log(`Single string "${inputString}".`);
        return;
    }
// recursive case
    else flippedString = inputString.slice(-1);
        for (let i = 0; i< flippedString.length; i++)
        console.log(`I put my thing down, flip it and reverse it: "${flippedString}"!`);
}
reverseString("Abcd");
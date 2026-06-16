// Write a function called make_avg() which will take an array of integers and the size of that array and return the average of those values.
function make_avg(arr, size) {
    let sum = 0;
    for (let i = 0; i < size; i++) {
        sum = sum + arr[i];
    }
    let average = sum / size;
    return average;
}

let myNumbers = [1, 40, 45, 50];

let mySize = myNumbers.length;

let result = make_avg(myNumbers, mySize);

console.log("The average is:", result);
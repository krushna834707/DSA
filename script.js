let arr1 = [10, 20, 30, 40, 50, -1, -2];
function searchByElement(arr1, ele) {
  for (let i = 0; i < arr1.length - 1; i++) {
    if (arr1[i] == ele) {
      return i;
    }
  }
  return -1;
}

function findNegativeNumber(arr1) {
  let count = 0;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] < 0) {
      count++;
    }
  }
  return count;
}

function findLargestNumber(arr1) {
  debugger;
  let max = 0;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] > max) {
      max = arr1[i];
    }
  }
  return max;
}

function secondLargest(arr1) {}

console.log(secondLargest());
// console.log(searchByElement(20));

// console.log(findNegativeNumber(arr1));

// console.log(findLargestNumber(arr1));

let arr = [4, 9, 0, 2, 8, 7, 1];
function second(arr) {
  debugger;
  let firstLargest = -Infinity;
  let secondLargest = -Infinity;
  if (arr.length < 2) {
    return -1;
  }

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > firstLargest) {
      secondLargest = firstLargest;
      firstLargest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] != firstLargest) {
      secondLargest = arr[i];
    }
  }
  return secondLargest;
}

console.log(second(arr));

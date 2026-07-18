function Sort(arr) {
  if (arr.length <= 1) {
    return true;
  }
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      return false; 
    }
  }
  return true;
}

console.log(Sort([10]));
console.log(Sort([1, 2, 3, 4, 5]));
console.log(Sort([1, 3, 2, 4, 5]));
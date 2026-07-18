function Greater_Numbers(arr, value) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > value) {
      result.push(arr[i]);
    }
  }
  return result;
}

console.log(Greater_Numbers([1, 5, 8, 12, 3], 5));
console.log(Greater_Numbers([10, 20, 30, 40], 25));
console.log(Greater_Numbers([1, 2, 3], 10));
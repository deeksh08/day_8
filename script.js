//Problem 1
// arr = [1, 2, 3, 4, 5, 6, 7]  
// target = 8
function twoPointer(arr, target){;
let left = 0;
let right = arr.length-1;
let count = 0;
while(left<right){
    const sum = arr[left]+arr[right];
    if(sum===target){
        count++;
        left++;
        right--;
    }else{
        left++;
        right--;
    }
  }
  return count;
}
arr = [1, 2, 3, 4, 5, 6, 7]  
target = 8
console.log(twoPointer(arr,target));



//Problem 2

function moveZeroes(nums) {
    let nonZeroIndex = 0;

    // Step 1: Move all non-zero elements to the front
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            nums[nonZeroIndex] = nums[i];
            nonZeroIndex++;
        }
    }

    // Step 2: Fill the remaining positions with 0
    for (let i = nonZeroIndex; i < nums.length; i++) {
        nums[i] = 0;
    }

    return nums;
}

// Example usage:
let nums = [0, 1, 0, 3, 12];
console.log(moveZeroes(nums)); // Output: [1, 3, 12, 0, 0]

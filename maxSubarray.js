function maxSubarray(arr) {
    let maxSoFar = nums[0] //menyimpan jumlah maksimum sejauh ini
    let currentMax= nums[0] //menyimpan jumlah maksimum sub array berakhir di index i
    let start = 0, end = 0, tempStart = 0

    for (let i = 1; i < arr.length; i++) {
        if(arr[i] > currentMax + arr[i]){
            currentMax = arr[i]
            tempStart = i
        }else{
            currentMax = currentMax + arr[i]
        }
        
        if(currentMax > maxSoFar){
            maxSoFar = currentMax
            start = tempStart
            end = i
        }
    }

    return {maxSum: maxSoFar, subArray: arr.slice(start, end + 1)}
}

const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
const result = maxSubarray(nums);

console.log("Subarray dengan jumlah terbesar:", result.subArray);
console.log("Jumlah terbesar:", result.maxSum);
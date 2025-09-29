function diffLargestAndSmallest(arr) {
    let arrString = arr.map(String)

    function manualSort(arr, compareFn) {
        let n = arr.length;

        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (compareFn(arr[j] , arr[j + 1]) > 0) {
                    let temp = arr[j]
                    arr [j] = arr[j + 1]
                    arr[j + 1] = temp
                }
            }
        }
        return arr
    }

    // comparator manual
    const compareLargest = (a, b) => (b + a).localeCompare(a + b)
    const compareSmallest = (a, b) => (a + b).localeCompare(b + a)

    // sorting
    const largest =  manualSort([...arrString], compareLargest).join("")
    const smallest =  manualSort([...arrString], compareSmallest).join('')

    // selisih
    const diff = BigInt(largest) -  BigInt(smallest)

    return {largest, smallest, diff:diff.toString()}
}

const nums = [5, 9, 3, 30];
const result = diffLargestAndSmallest(nums);

console.log("Bilangan Terbesar :", result.largest);
console.log("Bilangan Terkecil :", result.smallest);
console.log("Selisih           :", result.diff);
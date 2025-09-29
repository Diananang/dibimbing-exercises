const arrayA = [1, 2, 3, 4, 5];
const arrayB = [3, 4, 5, 6, 7];
//find common element
//find unique elements

function findCommonElements(arr1, arr2) {
    return arr1.filter(element => arr2.includes(element));
}

function findUniqueElements(arr1, arr2) {
    const uniqueElement1 = arr1.filter(element => !arr2.includes(element)); //menfilter arr1, dimana tidak ada element di array2 yang sama. output:
    //console.log(uniqueElement1);
    
    const uniqueElement2 = arr2.filter(element => !arr1.includes(element));

    return [...uniqueElement1 , ...uniqueElement2]; // mengcopy nilai (pilihan)
}

const common = findCommonElements(arrayA, arrayB);
console.log(`Array yang sama: ${common}`);
const unique = findUniqueElements(arrayA, arrayB);
console.log(`Array unik: ${unique}`);

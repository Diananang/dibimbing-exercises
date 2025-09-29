/*
* Complete the 'findTotal' function below.
*
* The function accepts INTEGER n as parameter.
*/
function findTotal(arr) {
    if (arr.length === 0){
        return false;
    }
    
    let point = 0;

    for (let num of arr){
        if (num === 7){
            point += 6;
        }else if (num % 2 === 0){
            point += 2;
        }else{
            point += 3;
        }
    }
    return point;
}
let numbers = [3,2,6,5,3,7,8]
console.log(findTotal(numbers));

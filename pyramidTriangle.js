function pyramidTriangle(n){
    let result = '';

    for(let i = 1; i <= n; i++){
        for (let j = 1; j <= i; j++) {
            result += j + ' ';
        }
        result  += '\n';
    }
    return result;
}

const number = 5;
console.log(pyramidTriangle(number));

function sockMerchant(word) {
    const countSocks = {};
    let pairs = 0;
    let unpairs = 0;

    for(let sock of word){
        countSocks[sock] = (countSocks[sock] || 0) + 1;
    }

    for(let sock in countSocks){
        pairs += Math.floor(countSocks[sock] / 2);
        unpairs += countSocks[sock] % 2;
    }

    console.log(countSocks);
    return [pairs, unpairs]
}
const socks = [1,2,1,1,3,4,3,2,4,5]
console.log(sockMerchant(socks));

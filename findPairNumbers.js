/*
* Complete the 'pasanganTerbesar' function below.
*
* The function accepts number as parameter.
*/

function pasanganTerbesar(number) {
    let array = String(number).split('').map(Number);
    
    let pairs = [];

    for (let i = 0; i < array.length - 1; i++){
        pairs.push([array[i], array[i+1]].join('')); //menambahkan angka ke dalam array dan menghilangkan tanda koma
    }
    let newNum = pairs.map(str => parseInt (str,10)); //menjadikan pasangan angka menjadi integer
    const pairMax = [...newNum].sort((a,b) => a-b).pop(); //mengembalikan angka max dengan pop
    return pairMax;
}
let numbers = 8395647;
console.log(pasanganTerbesar(numbers));

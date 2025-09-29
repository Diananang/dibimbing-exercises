function towerBuilding(n) {

    let result = ""
    for (let i = 1; i <= n; i++) { //membentuk kolom
        for (let j = 0; j < n - i; j++) { // memberi spasi di kiri, jika index 0 dan < n-i maka spasi terus bertambah sampai n-i
            result += " ";   
        }

        for (let k = 0; k < i * 2 - 1; k++) { //mencetak tower
            result += "*";
        }
        result += '\n'
    }
    return result;
}
console.log(towerBuilding(5));

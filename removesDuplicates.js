function removeDuplicates(str) {
    //Buat objek baru untuk menyimpan string
    let chars = {};
    //membuat string baru untuk hasil
    let output = '';

    for (let i = 0; i < str.length; i++) {//loop string
        //memeriksa apakah karakter sudah ada dalam objek chars
        if (!chars[str[i]]) {
            chars[str[i]] = true; // jika belum tambahkan objek sebagai true
            output += str[i]; //menambahkan objek sebagai string ke hasil akhir
        }
    }

    return output;
}

console.log(removeDuplicates("programming")); // Output: "progamin"
console.log(removeDuplicates("JavaScript"));  // Output: "JavScript"
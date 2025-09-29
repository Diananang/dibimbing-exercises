function countVowelsUsingObjectValues(str, vowels) {
    //membuat obejk kosong untuk menyimoan jumlah huruf vokal
    const vowelCounts = {}; 

    // Inisialisasi objek dengan huruf vokal
    /**misal [a,i,u,e,o] maka hasilnya
     * {
     * a: 0,
     * i: 0,
     * e: 0,
     * u: 0,
     * o: 0
     * } setiap huruf vokal dimulai dari 0 karena belum dihitung
     */
    vowels.forEach(vowel => vowelCounts[vowel] = 0);

    // Iterasi string dan hitung jumlah vokal
    [...str.toLowerCase()].forEach(char => { //[...str] mengubah string menjadi array agar bisa dihitung satu persatu
        if (char in vowelCounts) { //jika karakter ada dalam vowelCounts maka tambah 1
            vowelCounts[char]++;
        }
    });

    // Menggunakan Object.values() untuk menjumlahkan semua kemunculan vokal menggunakan reduce
    return Object.values(vowelCounts).reduce((total, count) => total + count, 0);
}

console.log(countVowelsUsingObjectValues("JavaScript", ["a", "e", "i", "o", "u"])); 
// Output: 3

console.log(countVowelsUsingObjectValues("Hello World", ["a", "e", "i", "o", "u"])); 
// Output: 3

function generateSpiral(n){
    const matrix = Array.from({ length: n }, () => Array(n).fill(0));

    let num = 1;            // angka awal
    let top = 0, bottom = n - 1;
    let left = 0, right = n - 1;

    while (top <= bottom && left <= right) {
        // 1. Isi baris atas (kiri ke kanan)
        for (let i = left; i <= right; i++) {
        matrix[top][i] = num++;
        }
        top++;

        // 2. Isi kolom kanan (atas ke bawah)
        for (let i = top; i <= bottom; i++) {
        matrix[i][right] = num++;
        }
        right--;

        // 3. Isi baris bawah (kanan ke kiri)
        if (top <= bottom) {
            for (let i = right; i >= left; i--) {
                matrix[bottom][i] = num++;
            }
            bottom--;
        }

        // 4. Isi kolom kiri (bawah ke atas)
        if (left <= right) {
            for (let i = bottom; i >= top; i--) {
                matrix[i][left] = num++;
            }
            left++;
        }
    }

    return matrix;
}
// Contoh penggunaan
const n = 4;
const result = generateSpiral(n);

// Cetak matriks spiral
result.forEach(row => console.log(row.join("\t")));
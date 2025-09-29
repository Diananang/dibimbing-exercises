// remove duplicate
function removesDuplicates(str) {
    let char = {}
    let output = ''

    for (let i = 0; i < str.length; i++) {
        if(!char[str[i]]){
            char[str[i]] = true;
            output += str[i];
        }
    }
    return output
    
}

console.log(removesDuplicates('thisiswhatitsoundslike'));

//reverse word

function reverseWord(str) {
    return str
    .split('')
    .reverse()
    .join('')
}
function reverseEachWord(str) {
    return str
    .split(" ")
    .map(word => word.split('').reverse().join(''))
    .join(' ')
}
console.log(reverseWord('Hello World'));
console.log(reverseEachWord('Hello World'));

// Exit board word
/**
 1. Tentukan rows
 2. tentukan columns
 3. buat fungsi search, jika i sama dengan panjang word return true, jika r,c,board!==word retrun false
 4. simpan board kedalam temporary kemudian tandai dengan # jika sudah dikunjungi
 5. periksa atas bawah kiri kanan
 6. kembalikan nilai board diambil dari temporary
 7. loop rows dan cols, jika search (r, c, 0) maka return true jika tidak return false di luar loop
 */
function exist(board, word) {
    let rows = board.length;
    let cols = board[0].length;

    function search(r, c, i){ //r == row, c = col, i = index
        if (i === word.length) {
            return true;
        }
        if (r < 0 || c < 0 || r >= rows ||c >= cols || board[r][c] !== word[i]) {
            return false
        }

        let temp = board[r][c];
        board[r][c] = '#'; //menandai telah dikunjungi

        // periksa (atas, bawah, kiri, kanan)
        let found = 
            search(r + 1, c, i + 1) ||
            search(r - 1, c, i + 1) ||
            search(r, c + 1, i + 1) ||
            search(r, c - 1, i + 1);

        board[r][c] = temp; //kembalikan huruf
        return found;
    }

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (search (r , c, 0)) {
                return true; //langsung exit kalau ketemu
            }
        }
    }
    return false;

}
let board = [
    ["A", "B", "C", "E"],
    ["S", "F", "C", "S"],
    ["A", "D", "E", "E"]
];

console.log(exist(board, 'ABCCED'));
console.log(exist(board, 'SEE'));
console.log(exist(board, 'ABCB'));

// Fibbonaci
function fibonacci(n) {
    let a = 0, b = 1;
    let result = [];

    for (let i = 0; i < n; i++) {
        result.push(a)
        let next =  a + b;
        a = b;
        b = next
    }
    return result;
}
console.log(fibonacci(10));

// Maxdepth
function maxDepth(root) {
    if (root === null) return 0;

    let queue = [root];
    let depth = 0;

    while (queue.length > 0) {
        let size = queue.length;
        for (let i = 0; i < size; i++) {
            let node = queue.shift(); 
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        depth++;
    }
    return depth;
}

class TreeNode {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

let root = new TreeNode(1);
root.left = new TreeNode(2, new TreeNode(4), new TreeNode(5));
root.right = new TreeNode(3);

console.log(maxDepth(root)); 

// maximal square
function maximalSquare(matrix) {
    if (matrix === 0) return 0;

    let rows = matrix.length;
    let cols = matrix[0].length
    let dynamic = Array.from({length: rows + 1}, () => Array(cols + 1).fill(0))
    let maxside = 0;

    for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
            if (matrix [r - 1][c - 1] === '1') {
                dynamic [r][c] = Math.min(
                    dynamic [r - 1][c], dynamic [r][c - 1], dynamic [r - 1][c- 1]
                )+ 1
                maxside = Math.max(maxside, dynamic[r][c])
            }
        }
    }
    return maxside * maxside;
}
let mtrx = [
    ["1","0","1","0","0"],
    ["1","0","1","1","1"],
    ["1","1","1","1","1"],
    ["1","0","0","1","0"]
];

console.log(maximalSquare (mtrx));

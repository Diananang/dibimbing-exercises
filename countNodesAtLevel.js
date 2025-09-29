class Node {
    constructor(value) {
        this.value = value
        this.left = null
        this.right = null
    }
}

function countNodesAtLevel(root, targetChar, targetLevel) {
    if(!root) return null

    let queue = [{node: root, level: 1}]
    let count = 0

    while (queue.length > 0) {
        let {node, level} = queue.shift()

        if (level === targetLevel && node.value === targetChar) {
            count ++
        }

        if (node.left) {
            queue.push({node: node.left, level: level + 1})
        }
        if (node.right) {
            queue.push({node: node.right, level: level + 1})
        }
    }
    return count
}

let root = new Node("A");
root.left = new Node("B");
root.right = new Node("A");
root.left.left = new Node("A");
root.left.right = new Node("C");
root.right.right = new Node("A");

// 🔹 Uji coba
console.log("Level 2, karakter 'A':", countNodesAtLevel(root, "A", 2)); // 1
console.log("Level 3, karakter 'A':", countNodesAtLevel(root, "A", 3)); // 2
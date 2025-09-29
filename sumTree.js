class Node {
    constructor(value) {
        this.value = value
        this.left = null
        this.right = null
    }
}

function sumTree(root) {
    if (!root) return null

    let queue = [root]
    let sum = 0

    while(queue.length > 0){
        let node =  queue.shift()
        sum += node.value

        if(node.left) queue.push(node.left)
        if(node.right) queue.push(node.right)
    }

    return sum
}

let root = new Node(5);
root.left = new Node(3);
root.right = new Node(7);
root.left.left = new Node(2);
root.left.right = new Node(4);
root.right.right = new Node(8);

console.log("Jumlah semua node (BFS):", sumTree(root));
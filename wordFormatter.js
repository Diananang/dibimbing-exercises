function wordFormatter(word) {
    let result = ""

    for(let i = 0; i < word.length; i++){
        if(i > 0 && word[i] === word[i].toUpperCase() && word[i] !== word[i].toLowerCase()){
            result += word[i].toLowerCase()
        }else{
            result += word[i]
        }
    }
    return result.split(' ').map(char => char.charAt(0).toUpperCase() + char.slice(1)).join(' ');
}

const greet = "SeLAMat MALAM Semua HalOO"
console.log(wordFormatter(greet));

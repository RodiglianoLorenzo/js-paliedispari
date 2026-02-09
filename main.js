// facciamo inserire la parola al utente 
// facicmo un controllo se la parola inserita e una parola palindroma

const word = prompt("type a word ")
console.log(word);
let reversed = '';

function check_palindroma(word) {

    for (let i = word.length - 1; i >= 0; i--) {
        const char = word[i]
        reversed += char
    }

    if (reversed === word) {
        console.log("You are Palindroma");

    } else {
        console.log("you are not Palindroma");

    }
    console.log(reversed);
    
}
check_palindroma(word)

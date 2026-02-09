//facciamo segliere al utente pari o dispari 
// facciamo segliere il numero al utente da 1 a 5
//il pc genera un numero a caso 
//faccimo la somma dei nuemri 
// in base al risultato vediamo se e pari o dispari

const pari_dispari = prompt("Type a Pari o dispari")
const numb = Number(prompt("Type a number between 1 to 5"))


function pc_number_random() {
    const PC_Numb = Math.floor(Math.random() * 5) + 1
    //const number_pc = `PC Roll ${PC_Numb}`
    console.log("The random number is", PC_Numb);

    return PC_Numb
}
let number = pc_number_random();

const somma = number + numb;
let check;


function check_pari_dispari() {
    if (somma % 2 === 0) {
        check = 'pari'
        console.log("E pari ");

    } else {
        check = 'dispari'
        console.log("E dispari");

    }

    console.log(somma);
    console.log(number, numb);

    return check;

}

if (pari_dispari === check){
    console.log("YOU WON");
    
} else{
    console.log("YOU LOST");
    
}


check_pari_dispari();
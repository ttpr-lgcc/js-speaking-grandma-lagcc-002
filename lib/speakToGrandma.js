'use strict';

let speakToGrandma = function(speak){

    if(speak === speak.toUpperCase()) {
        return "NO, NOT SINCE 1938!";
    } else {
        return "HUH?! SPEAK UP, SONNY!";
    }
};

module.exports = speakToGrandma;


console.log(speakToGrandma('GRANNY'));
console.log(speakToGrandma('what I meant is'));
console.log(speakToGrandma('DID YOU HEAR ME?'));



'use strict';

let speakToGrandma = function(speak){
    const text1=speak.toUpperCase();

    if(speak==text1){
        return 'NO, NOT SINCE 1938!';
    } else{
        return 'HUH?! SPEAK UP, SONNY!';
    }
};
    let text2='HELLO GRANNY!';
    console.log(speakToGrandma(text2));
module.exports = speakToGrandma;
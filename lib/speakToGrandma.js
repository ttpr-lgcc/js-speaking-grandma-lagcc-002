'use strict';

let speakToGrandma = function(speak){
    if (speak === speak.toUpperCase() && /[A-Z]/.test(speak)) {
        return "NO, NOT SINCE 1938!";
    } else {
        return "HUH?! SPEAK UP, SONNY!";
    }
};

module.exports = speakToGrandma;
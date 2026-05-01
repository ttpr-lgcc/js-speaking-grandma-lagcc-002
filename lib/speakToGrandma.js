"use strict";

let speakToGrandma = function (speak) {
  if (speak === speak.toUpperCase()) {
    console.log("NO! Not Since 1938.");
  } else {
    console.log("Huh?Speak up sonny");
  }
};

speakToGrandma("HELLO GRANDMA"); // → "NO! Not Since 1938."
speakToGrandma("hello grandma"); // → "Huh?Speak up sonny"
speakToGrandma("Hello!"); // → "Huh?Speak up sonny"

module.exports = speakToGrandma;

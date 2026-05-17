function speakToGrandma(sentence) {
    if (sentence === sentence.toUpperCase()) {
      return "NO, NOT SINCE 1938!";
    } else {
      return "HUH?! SPEAK UP, SONNY!";
    }
  }
  
  module.exports = speakToGrandma;
function firstNonRepeatingLetter(s) {
  if (s.length == 0){
    return "";
  }
  
  // Count the occurrence
  let bank = {};
  for (let char of s){
    let charCaseInsensitive = char.toLowerCase();
    if (charCaseInsensitive in bank){
      bank[charCaseInsensitive] += 1;
    } else {
      bank[charCaseInsensitive] = 1;
    }
  }
  
  // Find the first char with 1 occurrence
  for (let char of s){
    let charCaseInsensitive = char.toLowerCase();
    if (bank[charCaseInsensitive] == 1){
      return char; 
    }
  }
  
  // All repeating
  return "";
}

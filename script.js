function firstWord(s) {
  // your code here
	if(s===""){return ""}
	let str = s.trimStart();
	let newStr = str.split(" ");
	return newStr[0]; 
}

// Do not change the code below

const s = prompt("Enter String:");
alert(firstWord(s));

let firstName: String = "Hello Shilpa";
console.log(firstName);
console.log(firstName.length);
console.log(firstName.toUpperCase);
console.log(firstName.charAt(2));
console.log(firstName.substring(0,5));
console.log(firstName.replace("Hello", "Hi"));
console.log(firstName.indexOf("Shilpa"));//becz substring starts with 6th idex

let lastName: String = "   Hello Jawale     ";
console.log(lastName.trim);
console.log(lastName.trimStart);
console.log(lastName.trimEnd);

let technologies: String = "Java, Typescript" ;
let result= technologies.split(",")
console.log(result);
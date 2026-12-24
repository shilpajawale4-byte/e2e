let names = new Set<any>();
names.add("ShilpaJawale");
names.add("Aayush");
console.log(names);
names.add("Shilpa");//It will not allow as it is duplicate

//2nd way
let color = new Set<any>(["Red", "Green","Blue","Violet"]);
console.log(color);
console.log(color.has("Red"));
color.delete("Blue");
console.log(color.size);

//browsers
let browsers2 = new Set<any>(["Chrome", "Edge","Firefox"]);
for(let test of browsers2){
    console.log(test);
} 

//clear method-->removes everything
browsers2.clear();
console.log(browsers2);//set(0){}-It will not print anything
console.log(browsers2.size);//0



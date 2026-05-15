// Object familiarization
let person={
 name:"Christy",
 age:21,
 place:"KLM", 
address: {
        houseName: "Kavoorazhikatu Veedu",
        streetName: "Nedumpana PO",
        pincode: 691576,
        district: "Kollam",
        state: "Kerala"
    }
}
console.log(`NAME:${person.name}`)
console.log(person.name)
console.log(person.name,person.age)
console.log(person.age)
console.log(person.place)
console.log(person["name"]);
person.name="AIROHX"
console.log(person["name"]);
console.log(person.address);
console.log(person.address.houseName);
console.log(person.address.streetName);
console.log(person.address.pincode);
console.log(person.address.district);
console.log(person.address.state);
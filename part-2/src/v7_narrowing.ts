//typeof 
let x = 123
console.log(typeof x === "number")

let x1 =[123]
console.log(typeof x1)

let x2 = null
console.log(typeof x1)

// type guard 
const print = (value: string | number) =>{

    if(typeof value === 'string'){
    return value.toUpperCase()
    }
    else if(typeof value == 'number'){
        return value
    }
    else return value
}

//*Truthiness

type User = {
    name : string
    address?:{
        street : string
    }
} | null

const loggedInUser : User = {
    name : "humu",
    address : {
        street: "ABC"
    }
}

const showAddress = (user : User) =>{
    if(user && user.address){
    console.log(user.address.street)
    return 
    }
    throw new Error("user not found")
}
showAddress(loggedInUser)
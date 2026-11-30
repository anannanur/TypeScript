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
//top type

let x : any = "hlw"
x= 123
// x.length

let somthing: unknown = '123'

somthing=231
// somthing.length

//?core type

let xx : number = 5

let xxx : void
// xxx = xx

let x2 : null
// x2 = xx

interface user {
    name: string | null
}

const a : user = {
    name : "humu"
}

const greet = () : void =>{
    console.log("Greetings")
}
greet()

const greet2 = () : undefined=>{
    console.log("Greetings")
    return undefined
}
greet2()

type Status = "pending" | "success"
let somestatus : string
let status : Status = "pending"
somestatus = status


const getError = (msg : string): never =>{
    throw new Error(msg)
}

// const x1: null = getError("err")


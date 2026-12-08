import {isPosition} from "../validation/positionValidaion.js"

const stock ={ ticker: "NVDA", value: 1, type: "stock" }
const etf ={ ticker: "NVDA", value: 1, type: "etf" }

const stock2 ={ ticker: "NVDA",  type: "stock" }
const stock3 ={ ticker: "NVDA", value: 1, type: "bond" }
/*null*/

const stock4 ={ ticker: "NVDA", value: "40", type: "stock" }
const stock5 ={ ticker: "NVDA", value: 0.5, type: "stock" }
const stock6 ={ ticker: "NVDA", value: -5, type: "stock" }

console.log("Valid stock: "+isPosition(stock))
console.log("Valid ETF:" +isPosition(etf))

console.log("Missing Value:"+isPosition(stock2))
console.log("Type is Bond:"+isPosition(stock3))
console.log("Null Input: "+isPosition(null))
console.log("Value is 40" +isPosition(stock4))
console.log("Value is 0.5:"+isPosition(stock5))
console.log("Value is -5:"+isPosition(stock6))
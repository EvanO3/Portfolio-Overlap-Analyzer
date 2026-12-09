import {isPosition, isEtfStorageData} from "../validation/positionValidaion.js"

const stock ={ ticker: "NVDA", value: 1, type: "stock" }
const etf ={ ticker: "NVDA", value: 1, type: "etf" }

const stock2 ={ ticker: "NVDA",  type: "stock" }
const stock3 ={ ticker: "NVDA", value: 1, type: "bond" }
/*null*/

const stock4 ={ ticker: "NVDA", value: "40", type: "stock" }
const stock5 ={ ticker: "NVDA", value: 0.5, type: "stock" }
const stock6 ={ ticker: "NVDA", value: -5, type: "stock" }


const etfData1=  {"XEQT.TO": {
    "holdings": { "NVDA": 10, "INTC": 10, "AMZN": 5 },
    "date": "2026-11-23"
  }}

const etfData2={"CHPS.TO" : 40}


const etfData3=  {"XEQT.TO": {
    "holdings": { "NVDA": 10, "INTC": 10, "AMZN": 5 },
    "date": "2026-13-01"
  }}

  const eftData4 ={"": {
    "holdings": { "NVDA": 10, "INTC": 10, "AMZN": 5 },
    "date": "2026-13-01"
  }}



  const eftData5 ={"": {
    "holdings": { },
    "date": "2026-13-01"
  }}
console.log('Real ETF data:' + isEtfStorageData(etfData1))
console.log('{"CHPS.TO":42} ' + isEtfStorageData(etfData2))
console.log("Empty holding: {} " + isEtfStorageData(eftData5))
console.log("weight:150: " + isEtfStorageData({"CHPS.TO" : 150}))
console.log("2026-13-01: " + isEtfStorageData(etfData3))
console.log("{:{valid data}}: " + isEtfStorageData(eftData4))
console.log("{} : " + isEtfStorageData({}))
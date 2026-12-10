/**Index file */
import fs from "node:fs/promises"
import { isPosition, isEtfStorageData } from "./validation/positionValidaion.js";
import {cwd} from "node:process"
import type { EtfStorage, Position } from "./types/position.js";
import path from "node:path"



const portfolioFilePath:string=cwd() +"/input/portfolio.json"

const eftHoldingFilePath:string =cwd() +"/input/etf-holding.json"

/**reading the portfolio */
async function readData(path:string):Promise<unknown> {
    try{
        const data:string = await fs.readFile(path, {encoding:'utf-8'});
        const portfolioData:unknown = JSON.parse(data)
        //console.log(portfolioData)
        return portfolioData
    }catch(err:unknown){
        if(err instanceof SyntaxError){
            console.error(`Invalid JSON: ${err.message} in ${path}`)
            process.exitCode=1

        }else if(err instanceof Error && 'code' in err && err.code ==="ENOENT"){
            console.error(`File Not Found ${err.message}`)
            process.exitCode=1
        }else if(err instanceof Error){
            console.error(err.message)
             process.exitCode=1
        }
        /**holder for now */
    return undefined;
     
        
    }
}


function checkPosition(position:unknown):position is Position[]{
    if(!Array.isArray(position)){
        return false
    }
   const positionData= position.every((p)=>isPosition(p));
   return positionData
}









async function main():Promise<void>{
    /**await must be there */
const userPortfolio =  await readData(portfolioFilePath)
const etfData =  await readData(eftHoldingFilePath)

if(userPortfolio === undefined || etfData ===undefined){
    return
}
/**getting file name */
const portfolioFileName=path.basename(portfolioFilePath)
const eftHoldingFilePathName=path.basename(eftHoldingFilePath)

if(!checkPosition(userPortfolio)){
    
    process.exitCode=1
    console.error(`Invalid Position: ${portfolioFileName}`)
    return
}


if(!isEtfStorageData(etfData)){
    process.exitCode=1
    console.error(`Invalid ETF Storage: ${eftHoldingFilePathName}`)
    return
}

console.log("Data and Files have been loaded successfully!")

return


}


await main()
// Steps for load the real files task

 /**
  * 1. Read Portfolio.json and etf-holding.json using asyn/await ✅
  * 2. JSON.parse each one into an unknown ✅
  * 3. Run each result through the correct type guard
  * 4. if a file is missing, isn't valid json, or fails the gaurd
  *     print a clear error message to stderr naming the issue and exit non-zero
  *     system.exit(1)
  */



/**This is a validation function 
 * to typegaurd and see if something is a position
 */


import type { Position } from "../types/position.js";


export function isPosition(pendingPosition:unknown ):pendingPosition is Position{
     if( typeof pendingPosition !== "object"){
    return false;
  }
  if(pendingPosition ===null){
    return false
  }

  if(!("ticker" in pendingPosition) || !("value" in pendingPosition) || !("type" in pendingPosition)){
    return false
  }
 

  if(!(typeof pendingPosition.ticker === "string")|| !(typeof pendingPosition.value === "number") ){
    return false
  }


  if(!(pendingPosition.value >0)){
    return false
  }

  if(pendingPosition.type !=="stock" && pendingPosition.type!=="etf"){
    return false
  }

  return true
}



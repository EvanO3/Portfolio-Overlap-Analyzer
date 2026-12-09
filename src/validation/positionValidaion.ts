/**This is a validation function
 * to typegaurd and see if something is a position
 */

const dateValidationRegex = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

import type { EtfData, EtfStorage, Position } from "../types/position.js";

export function isPosition(
  pendingPosition: unknown,
): pendingPosition is Position {
  if (typeof pendingPosition !== "object") {
    return false;
  }
  if (pendingPosition === null) {
    return false;
  }

  if (
    !("ticker" in pendingPosition) ||
    !("value" in pendingPosition) ||
    !("type" in pendingPosition)
  ) {
    return false;
  }

  if (
    !(typeof pendingPosition.ticker === "string") ||
    !(typeof pendingPosition.value === "number")
  ) {
    return false;
  }

  if (!(pendingPosition.value > 0)) {
    return false;
  }

  if (pendingPosition.type !== "stock" && pendingPosition.type !== "etf") {
    return false;
  }

  return true;
}


export function isEtfStorageData(data: unknown): data is EtfStorage {
  /**Using helper function to do object checks */
  if (isPlainObject(data)) {
    if(Object.keys(data).length ===0){
        return false
    }
    for (const [key, value] of Object.entries(data)) {
      if (key.trim().length === 0) {
        return false;
      }
      /**Inner Guard Check */
      if (!isEtfData(value)) {
        return false;
      }
    }
  } else {
    return false;
  }

  return true;
}

function isEtfData(value: unknown): value is EtfData {
  if (!isPlainObject(value)) {
    return false
  }
    if (!("date" in value)) {
      return false;
    }
    if (
      typeof value.date !== "string" ||
      !dateValidationRegex.test(value.date)
    ) {
      return false;
    }

    if (!("holdings" in value)) {
      return false;
    }

    if (!isPlainObject(value.holdings)) {
        return false
    }
      /**check to see if the holding obejct is empty, if so it's invalid */
      if (Object.keys(value.holdings).length === 0) {
        return false;
      }
      for (const [key, etfWeight] of Object.entries(value.holdings)) {
        /**case to check inner ticker */
        if (key.trim().length === 0) {
          return false;
        }

        if (typeof etfWeight !== "number") {
          return false;
        }
        if (!(etfWeight > 0 && etfWeight <= 100)) {
          return false;
        }
      }
      return true;
    } 
  



function isPlainObject(data: unknown): data is Record<string, unknown> {
  if (typeof data !== "object") {
    return false;
  }
  if (data === null) {
    return false;
  }
  if (Array.isArray(data)) {
    return false;
  }
  return true;
}

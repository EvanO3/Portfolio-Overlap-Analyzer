/**
 * 
 * Types needed
 * Portfolio type
 * stock type
 * ETF type
 * portfolio can be a discriminator union based on stock and ETF
 */


export type Position=  Stock | EtfPosition
export type EtfStorage  = Record<string,EtfData>

export type Stock={
    ticker:string,
    value:number
    type:"stock"
}

export type EtfPosition ={
    ticker:string,
    value:number
    type:"etf"
}

export type EtfData ={

    /**This will allow for the company name and weight */
    holdings:Record<string,number>,
    date: string

}



function handlePosition(portfolio:Position):void{
    switch(portfolio.type){
        case "stock":
            console.log("It's a stock")
            break
        case "etf":
            console.log("It's an ETF")
            break;

    }

}
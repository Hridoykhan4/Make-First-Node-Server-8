import type { IncomingMessage } from "http";


// client theke chunk wise je data gula ashbe oigulak reassemble korbe, express e middleware diye handle kora hy
export const bodyParser = (req: IncomingMessage) : Promise<any> => {

    //  purata client theke pathabe, chunk hobe --> reassemble hbe, so 
    let body = ""

    return new Promise((resolve, reject) => {
        // req er moddhe body nai ase event listener, on mane listen korche .
        // kono stream I mean data pele data naam e event k trigger korbe, event jokhon listen akare thake tokhon data trigger hoite thake, trigger er shathe data te chunk ashe

        // event listen hote thakche, r jokhoni kono stream ashche, data k call korche  
        req.on('data', chunk => {
            body += chunk
        })
        // on lisener end korbe, shob stream chole ashse so ebar end trigger hbe
        req.on('end', () => {
            try{
                resolve(JSON.parse(body))
            }
            catch(err) {
                reject(err)
            }
        })
    })
}
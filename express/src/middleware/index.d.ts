// amader express er request type er moddhe user naam e kono kisu nai 
// etak amra rakhbo optional
// ekhane amar jwtpayload rakhsi user er type, alada Type banano jabe

import type { JwtPayload } from "jsonwebtoken";

declare global {
    namespace Express {
        interface Request {
            user?: JwtPayload
        }
    }
}
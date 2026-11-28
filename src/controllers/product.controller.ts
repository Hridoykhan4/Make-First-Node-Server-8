import type { IncomingMessage, ServerResponse } from "http";
import { emitWarning } from "process";
import { productService } from "../services/product.service";

const productController = (req: IncomingMessage, res: ServerResponse) => {
    const url = req.url;
    const method = req.method;


    console.log(url);

    // const products = [
    //     {
    //         id: 1,
    //         name: "Product-1",
    //         price: 20
    //     },
    //     {
    //         id: 2,
    //         name: "Product-2",
    //         price: 100
    //     }
    // ]
      
    const products =  productService()
    console.log(products);

    // Get All Product
    if(url === '/products' && method === 'GET') {
res.writeHead(200, {
  "content-type": "application/json",
});
res.end(JSON.stringify({ message: "Products retrieved successfully" , data: products}));
    }
}



export default productController


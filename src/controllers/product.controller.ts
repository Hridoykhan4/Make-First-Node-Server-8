import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../services/product.service";
import type { IProduct } from "../types/product";
import { bodyParser } from "../utils/parsebody";
import { sendResponse } from "../utils/sendResponse";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  console.log(url);

  const urlParams = url?.split("/");

  const id =
    urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;

  console.log(id);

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

  const products = productService();
  // console.log(products);

  // Get All Product
  if (url === "/products" && method === "GET") {

    try{
        sendResponse(res, true, 200, 'Products retrieved successfully', products)    
        // res.writeHead(200, {
        //   "content-type": "application/json",
        // });
        // res.end(
        //   JSON.stringify({
        //     message: "Products retrieved successfully",
        //     data: products,
        //   }),
        // );
    }
    catch(err) {
        sendResponse(res, false, 500, 'Internal Server Error')
    }
  } 
  else if (method === "GET" && id !== null) {

    try{

        const products = productService();
        const product = products.find((p: IProduct) => p.id === id);
    
        if(!product) {
            return sendResponse(res, false, 404, "Product not found")
            // res.writeHead(404, {'content-type': 'application/json'});
            // res.end(JSON.stringify({message: "Product not found"}))
        }
        sendResponse(res, true, 200, 'Product retrieved', product)
    }
    catch(err){
        sendResponse(res, false, 500, "Internal Server Error")
    }

  } else if (method === "POST" && url === "/products") {
    // jehetu promise return korbe
    const body = await bodyParser(req);
    // console.log(body);

    const newProduct = {
      id: Date.now(),
      ...body,
    };

    const products = productService();
    products.push(newProduct);
    createProduct(products);

    sendResponse(res, true, 201, 'Product created Successfully', newProduct)

    // res.writeHead(201, {
    //   "content-type": "application/json",
    // });
    // res.end(
    //   JSON.stringify({
    //     message: "Product created successfully",
    //     data: newProduct,
    //   }),
    // );
  } else if (method === "PUT" && id !== null) {
    const body = await bodyParser(req);
    const products = productService();

    const index = products.findIndex((p: IProduct) => p.id === id);

    if (index < 0) {
      res.writeHead(404, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Product not found",
        }),
      );
    }

    products[index] = { id: products[index].id, ...body };

    createProduct(products);
    res.writeHead(200, { "content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product updated successfully",
        data: products[index],
      }),
    );
  } else if (method === "DELETE" && id !== null) {
    const products = productService();
    const index = products.findIndex((p: IProduct) => p.id === id);
    if (index < 0) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Product Not Found!",
        }),
      );
    }

    products.splice(index, 1);
    createProduct(products);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product deleted successfully",
      }),
    );
  }
};

export default productController;

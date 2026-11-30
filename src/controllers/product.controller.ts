import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../services/product.service";
import type { IProduct } from "../types/product";
import { bodyParser } from "../utils/parsebody";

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
    res.writeHead(200, {
      "content-type": "application/json",
    });
    res.end(
      JSON.stringify({
        message: "Products retrieved successfully",
        data: products,
      }),
    );
  } else if (method === "GET" && id !== null) {
    const products = productService();
    const product = products.find((p: IProduct) => p.id === id);

    if(!product) {
        res.writeHead(404, {'content-type': 'application/json'});
        res.end(JSON.stringify({message: "Product not found"}))
    }

    res.writeHead(200, {
      "content-type": "application/json",
    });

    res.end(JSON.stringify({ message: "Product retrieved", data: product }));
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

    res.writeHead(201, {
      "content-type": "application/json",
    });
    res.end(
      JSON.stringify({
        message: "Product created successfully",
        data: newProduct,
      }),
    );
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

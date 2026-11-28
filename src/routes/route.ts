import type { IncomingMessage, ServerResponse } from "node:http";
import productController from "../controllers/product.controller";

const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  if (url === "/" && method === "GET") {
    console.log("This is root route");
    res.writeHead(200, {
      "content-type": "application/json",
    });
    // res.end('This is root route, Hello World')
    res.end(JSON.stringify({ message: "This is root route, Hello World" }));
  } else if (url?.startsWith("/products")) {
    productController(req, res)
    // res.writeHead(200, {
    //   "content-type": "application/json",
    // });
    // res.end(JSON.stringify({ message: "This is products route" }));
  } else {
    console.log("This route is not defined");
    res.writeHead(404, {
      "content-type": "application/json",
    });
    res.end(JSON.stringify({ message: "This route is not defined yet" }));
  }
};

export default routeHandler;

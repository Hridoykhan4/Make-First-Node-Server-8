import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import routeHandler from "./routes/route";
import config from "./config";

const server: Server = createServer((req: IncomingMessage, res: ServerResponse) => {

    routeHandler(req, res)
    // console.log("req", req);
    // console.log("res", res);
    const url = req.url // '/products'. '/courses'
    const method = req.method

    // if(url === '/' && method === 'GET') {
    //     console.log('This is root route');
    //     res.writeHead(200, {
    //         'content-type': 'application/json'
    //     })
    //     // res.end('This is root route, Hello World')
    //     res.end(JSON.stringify({ message: "This is root route, Hello World" }));
    // }
    // else if(url?.startsWith('/products')) {
    //     res.writeHead(200, {
    //       "content-type": "application/json",
    //     });
    //     res.end(JSON.stringify({ message: "This is products route" }));

    // }
    
    
    // else{
    //     console.log('This route is not defined');
    //     res.writeHead(404, {
    //         'content-type': 'application/json'
    //     })
    //     res.end(JSON.stringify({message: 'This route is not defined yet'}))
    // }
})

server.listen(config.port, () => {
    console.log(`Server is successfully running ${config.port}`);
})
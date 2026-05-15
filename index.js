import http from 'http';
import { products } from './data.js';

const server = http.createServer((req, res) => {
    const { method, url } = req;
    res.setHeader('Content-Type', 'application/json');

    switch (method) {
        case 'GET':
            if (url === '/products') {
                res.writeHead(200);
                res.end(JSON.stringify(products));
            }
            break;

        case 'POST':
            if (url === '/products') {
                let body = '';
                req.on('data', chunk => { body += chunk.toString(); });
                req.on('end', () => {
                    const newProduct = JSON.parse(body);
                    newProduct.id = Date.now();
                    products.push(newProduct);
                    res.writeHead(201);
                    res.end(JSON.stringify(newProduct));
                });
            }
            break;

        default:
            res.writeHead(404);
            res.end(JSON.stringify({ message: "Маршрут не найден" }));
    }
});

server.listen(3005, () => {
    console.log('Сервер запущен на http://localhost:3005/products');
});
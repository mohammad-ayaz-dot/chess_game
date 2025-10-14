"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const express_1 = __importDefault(require("express"));
const GameManager_1 = require("./GameManager");
const app = (0, express_1.default)();
app.listen(3000, () => {
    console.log("App is listining on port 3000");
});
const wss = new ws_1.WebSocketServer({ port: 8080 });
wss.on('connection', function connection(ws) {
    ws.on('error', console.error);
    GameManager_1.gameManager.addUser(ws);
    ws.on('close', function () {
        GameManager_1.gameManager.removeUser(ws);
    });
    ws.send('something');
});

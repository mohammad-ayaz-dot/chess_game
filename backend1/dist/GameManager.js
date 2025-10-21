"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gameManager = exports.GameManager = void 0;
const messages_1 = require("./messages");
const Game_1 = require("./Game");
class GameManager {
    games;
    pendingUser;
    users;
    static instance;
    constructor() {
        this.games = [];
        this.pendingUser = null;
        this.users = [];
    }
    static getInstance() {
        if (!this.instance) {
            return this.instance = new GameManager();
        }
        else {
            return this.instance;
        }
    }
    addUser(socket) {
        this.users.push(socket);
        this.addHandler(socket);
    }
    removeUser(socket) {
        this.users = this.users.filter(user => user !== socket);
    }
    addHandler(socket) {
        socket.on('message', (data) => {
            const message = JSON.parse(data.toString());
            console.log(message);
            if (message.type == messages_1.INIT_GAME) {
                if (this.pendingUser) {
                    //Start Gems
                    const game = new Game_1.Game(this.pendingUser, socket);
                    this.games.push(game);
                    this.pendingUser = null;
                }
                else {
                    this.pendingUser = socket;
                }
            }
            if (message.type === messages_1.MOVE) {
                const game = this.games.find(game => game.player1 === socket || game.player2 === socket);
                if (game) {
                    game.makeMove(socket, message.payload.move);
                }
            }
        });
    }
    handleMessage() {
    }
}
exports.GameManager = GameManager;
exports.gameManager = GameManager.getInstance();

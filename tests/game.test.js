"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {createGame,resultOf}=require("../game.js");
test("eight win patterns for both players",()=>{
 for (const p of ["X","O"]) for (const line of [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]) {
 const board=Array(9).fill(""); line.forEach(i=>board[i]=p); assert.deepEqual(resultOf(board),{winner:p,line}); }
});
test("turns, invalid moves, winning lock, restart",()=>{
 const g=createGame(); assert.equal(g.move(-1),false); assert.equal(g.move(0),true); assert.equal(g.move(0),false);
 [3,1,4,2].forEach(i=>assert.equal(g.move(i),true)); assert.equal(g.state().result.winner,"X"); assert.equal(g.move(8),false);
 g.reset(); assert.deepEqual(g.state(),{board:Array(9).fill(""),currentPlayer:"X",result:null});
});
test("O win and draw are terminal",()=>{
 const g=createGame(); [0,3,1,4,8,5].forEach(i=>assert.equal(g.move(i),true)); assert.equal(g.state().result.winner,"O");
 g.reset(); [0,1,2,4,3,5,7,6,8].forEach(i=>assert.equal(g.move(i),true)); assert.equal(g.state().result.winner,null); assert.equal(g.move(8),false);
});
test("state snapshot cannot mutate game",()=>{const g=createGame(); const s=g.state(); s.board[0]="O"; assert.equal(g.state().board[0],"");});

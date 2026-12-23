const test=require("node:test"),assert=require("node:assert/strict");
const {createUI}=require("./dom-harness.cjs");
const root=require("node:path").join(__dirname,"..");
test("entrypoint creates nine native button controls, detects win, and restarts",()=>{
 const {el,ctx}=createUI(root,"index.html","game.js");
 const cells=el("game").children; assert.equal(cells.length,9);
 [0,3,1,4,2].forEach(i=>cells[i].dispatch("click"));
 assert.equal(el("status").textContent,"Player X wins!"); assert.equal(cells[2].dataset.win,"true"); assert.equal(el("new-game").hidden,false);
 cells[8].dispatch("click"); assert.equal(cells[8].textContent,"");
 el("new-game").dispatch("click"); assert.equal(el("status").textContent,"Player X's turn");assert.equal(ctx.focused,cells[0]);assert.equal(cells.every(c=>c.textContent===""),true);
});

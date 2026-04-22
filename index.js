import { Division } from "./Division.js";

const nodeInputOne = document.querySelector(".inputOne");
const nodeInputTwo = document.querySelector(".inputTwo");
const nodeBtn = document.querySelector(".btn");



nodeBtn.addEventListener("click", ()=>{
    console.log(Division(nodeInputOne.value, nodeInputTwo.value));
});
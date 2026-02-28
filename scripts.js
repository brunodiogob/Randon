function generateNumber(){
console.log("rodando")
   const minInput = document.querySelector(".min").value
   const maxInput = document.querySelector(".max").value

   if(minInput === "" || maxInput === ""){
      alert("Preencha os dois campos")
      return
   }

   const min = Math.ceil(Number(minInput))
   const max = Math.floor(Number(maxInput))

   if(min >= max){
      alert("O número mínimo deve ser menor que o máximo")
      return
   }

   const result = Math.floor(Math.random() * (max - min + 1)) + min;

   const resultElement = document.querySelector(".result")
   resultElement.innerHTML = "Número Sorteado: " + result

   const dice = document.querySelector(".dice")

dice.classList.add("roll")

setTimeout(() => {
   dice.classList.remove("roll")
}, 1000)
}

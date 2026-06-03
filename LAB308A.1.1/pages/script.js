//Part 1: Stack Overflow

let count = 0;

function countUp(){
    count+=1
    countUp()
}

try {
    countUp()
} catch (error) {
    console.log(count)
    console.log(error)

}

//Part 3: Deferred Execution

let arr = [];

function isPrimeFun(n) {
  for (let i = n + 1; i <= 100; i++) {
    let isPrime = true;

    for (let j = i - 1; j >= 2; j--) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime === true) {
      arr.push(i);
      console.log(i);
    }
  }

  return arr;
}

console.log(isPrimeFun(10));

let div = document.getElementById("div1");
console.log(div)

for(num of arr){
    let text = document.createElement("p")
    text.innerText = num
    div.appendChild(text)
}

for(num of arr){
    let text = document.createElement("p")
    text.innerText = num
    div.appendChild(text)
}

setTimeout(()=>{


    alert("Calculation Complete.")


},3000)
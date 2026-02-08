function celsiusToFahrenheit(celsius){
    return (celsius * 9/5) + 32;
};
function fahrenheitToCelsius(fahrenheit){
    return (fahrenheit - 32) * 5/9;
};

let input = document.getElementById("inp");
let celcius = document.getElementById("c");
let fahren = document.getElementById("f");
let done = document.getElementById("done");
let result = document.getElementById("result");

done.onclick = function(){
  let value = input.value.trim();
  let number = Number(value);

  if(value === "" || isNaN(number)){
    result.textContent = "please enter a degree";
  }else{
    if(fahren.checked){
      let c = celsiusToFahrenheit(number);
      result.textContent = `degree in celcius : ${Math.round(c)} `;
    }
    else if(celcius.checked){
      let f = fahrenheitToCelsius(number);
      result.textContent = `degree in fahrenheit :${Math.round(f)}`;
    }
  }
};
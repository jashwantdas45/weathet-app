let input = document.getElementById('input');
let btn = document.getElementById('btn');

const getCity = async city => {
  let apiKey = "b9562619922c2deb7fff33bf572796cc";
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const responce = await fetch(url);
    const data = await responce.json();
    document.getElementById('ads').innerText = data.name;
    document.getElementById('temp').innerText = data.main.temp + 'C';
    document.getElementById('wind').innerText = data.wind.speed + 'MPS';
    document.getElementById('humi').innerText = data.main.humidity + '%';
    document.getElementById('air').innerText = data.main.pressure;

  } catch (error) {
    console.log('error is:', error.message);
  }
}

getCity('Mandsaur');

btn.addEventListener('click', () => {
  if(input.value == ''){
    getCity('Mandsaur');
  }
  else{
    getCity(input.value);
  }
});

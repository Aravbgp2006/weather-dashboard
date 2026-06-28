const API_KEY = "9f04cc5098b588902e1ca38d833ae85d";

async function getWeather(){

let city = document.getElementById("city").value;

let url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

let response = await fetch(url);

let data = await response.json();

document.getElementById("cityName").innerHTML =
data.name;

document.getElementById("temp").innerHTML =
Math.round(data.main.temp) + "°C";

document.getElementById("condition").innerHTML =
data.weather[0].main;

document.getElementById("humidity").innerHTML =
"Humidity: " + data.main.humidity + "%";

document.getElementById("wind").innerHTML =
"Wind: " + data.wind.speed + " km/h";

document.getElementById("icon").src =
"https://openweathermap.org/img/wn/" +
data.weather[0].icon +
"@2x.png";

const ctx = document.getElementById('weatherChart');

new Chart(ctx,{
type:'line',
data:{
labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
datasets:[{
label:'Temperature',
data:[30,31,29,33,35,34,32]
}]
}
});

}
let weather = data.weather[0].main;

if(weather === "Rain"){
document.body.style.background =
"linear-gradient(135deg,#374151,#111827)";
}

if(weather === "Clear"){
document.body.style.background =
"linear-gradient(135deg,#0ea5e9,#2563eb)";
}

if(weather === "Clouds"){
document.body.style.background =
"linear-gradient(135deg,#475569,#1e293b)";
}
setInterval(() => {

let now = new Date();

document.getElementById("datetime")
.innerHTML = now.toLocaleString();

},1000);
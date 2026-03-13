const apiUrl="https://api.openweathermap.org/data/2.5/weather?units=metric"
const apiKey="f3c16629b47e099bbf214d5a64698954"

const searchBox=document.querySelector('.input')
const searchBtn=document.querySelector('button')

async function checkWeather(city){
    const response=await fetch(apiUrl +'&appid='+apiKey+'&q='+city);
    var data=await response.json();
    console.log(data);
    document.querySelector('.city').innerHTML=data.name;
    document.querySelector('.temperature').innerHTML=Math.round(data.main.temp)+'°C';
    document.querySelector('.humidityValue').innerHTML=data.main.humidity+'%';
    document.querySelector('.speedValue').innerHTML=data.wind.speed+'km/h';
}
searchBtn.addEventListener("click",()=>{
    checkWeather(searchBox.value);
});
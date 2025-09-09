async function Weather() {
    const city = document.getElementById("CityName").value;
    const API_KEY =  "55c0daa1bb3bb355840f6ca90965dc6d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=en`;

    const WeatherInfo = await fetch(url);
    const data = await WeatherInfo.json();

    if(data.cod === 404){
        document.getElementById("City").innerHTML = "No such city found."
        document.getElementById("Degrees").innerHTML = "Unable to show temperature."
        document.getElementById("Info").innerHTML = "There is no information about this city."
    }else{
        document.getElementById("City").innerHTML = `Your City ${data.name}.`
        document.getElementById("Degrees").innerHTML = `Degrees in your city ${Math.floor(data.main.temp)} C.`

        const InfoIcon = data.weather[0].description.toLowerCase()

        let icon ;

        if(InfoIcon.includes("rain")){
            icon = '🌧️'
            document.body.style.background = "yellow";
        }else if(InfoIcon.includes("clear")){
            icon = "☀️"
            document.body.style.background = "yellow";
        }else if(InfoIcon.includes("snow")){
            icon = "❄️"
            document.body.style.background = "yellow";
        }else{
            icon = "☁️"
            document.body.style.background = "#81C9E6";
        }

        document.getElementById("Info").innerHTML = `Information in your city: It's ${InfoIcon} ${icon} in ${data.name}`

    }
}


document.getElementById("CityName").addEventListener("keydown",function(Btn){
  if(Btn.key === "Enter"){
    Weather();
    document.getElementById("CityName").value = "";
    
  }
});
const api_key = "a6e26d1dc415890c07ac86e0db253d20";
const base_url = "https://api.openweathermap.org/data/2.5/weather?q=";
const city = "Monterrey";
const url= base_url + city + `&appid=${api_key}&units=metric`;

async function obtenerTemperatura() {
    try{
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    
    if(datos.main && datos.main.temp){
        document.getElementById("temp").innerHTML =
        datos.main.temp + "ºC";
    }
    else{
        document.getElementById("temp").innerHTML =
        "No se pudo obtener la temperatura";
    }
}catch(error){
console.error("Error al obtener la temperatura:",error);
document.getElementById("temp").innerHTML =
"Error al obtener la temperatura";


}
}

obtenerTemperatura();
setInterval(obtenerTemperatura,60000);
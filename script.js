const mainc2=document.querySelector('.maincontainer2')
const mainc=document.querySelector('.maincontainer')
const button = document.querySelector('#button')
function failed(){
    console.log('Failed to get location')
}
button.addEventListener('click',async function(){
    navigator.geolocation.getCurrentPosition(gotLocation,failed)
})

async function getdata(lat,long){
    const data= await fetch(`https://api.weatherapi.com/v1/current.json?key=9efd69d0d569404c8ed193710252008&q=${lat},${long}&aqi=yes`)
    return await data.json()
}

async function gotLocation(position){
    lat=(position.coords.latitude)
    long=(position.coords.longitude)
    const result = await getdata(lat,long)
    console.log(result)
    displayresult(result)
    mainc.style.display="none"
    mainc2.style.display="block"
}
// setInterval(()=>{
//     let time = new Date()
//     const timer = document.querySelector(".time");
//     timer.innerHTML=time.toLocaleTimeString()
// },1000);


const submit= document.querySelector('#submit')
submit.addEventListener('submit',async function(e){
    e.preventDefault()
    const city=document.querySelector('#city').value
    const result = await getdata2(city)
    console.log(result)
    displayresult(result)
    mainc.style.display="none"
    mainc2.style.display="block"
}
)
async function getdata2(city){
    const data= await fetch(`https://api.weatherapi.com/v1/current.json?key=9efd69d0d569404c8ed193710252008&q=${city}&aqi=yes`)
    return await data.json()
}

function displayresult(result){
    const loc = document.querySelector(".loc");
    const tempmain = document.querySelector(".tempmain");
    const tempf = document.querySelector(".tempf");
    const desc = document.querySelector(".desc");
    const imaged = document.querySelector(".imaged");

    const timer = document.querySelector(".time");

    const humidity = document.querySelector(".humidity");
    const wind = document.querySelector(".wind");
    const cloud = document.querySelector(".cloud");
    const visi = document.querySelector(".visi");
    const precip = document.querySelector(".precip");

    const index = document.querySelector(".index");
    const ozone = document.querySelector(".ozone");
    const uv = document.querySelector(".uv");

    tempmain.innerHTML=`${result.current.temp_c}°C`
    tempf.innerHTML=`Feels like ${result.current.feelslike_c}°C`
    desc.innerHTML=result.current.condition.text
    loc.innerHTML=`${result.location.name},${result.location.region}`
    humidity.innerHTML=`Humidity : ${result.current.humidity}%`
    wind.innerHTML=`Wind speed : ${result.current.wind_kph}kmph`
    cloud.innerHTML=`Cloud Cover : ${result.current.cloud}%`
    visi.innerHTML=`Visibility : ${result.current.vis_km}km`
    precip.innerHTML=`Precipitation : ${result.current.precip_mm}mm`
    imaged.src=result.current.condition.icon
    index.innerHTML=`US EPA Index : ${result.current.air_quality['us-epa-index']}`
    ozone.innerHTML=`Ozone : ${result.current.air_quality.o3}`
    uv.innerHTML=`UV : ${result.current.uv}`
    timer.innerHTML=result.location.localtime
}
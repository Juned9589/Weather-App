let weatherCard = document.getElementById("weatherCard")
let errorHead = document.getElementById("errorHead")
let historyContainer = document.getElementById("historyContainer")
let form = document.querySelector("form")
let input = document.querySelector("input")
let h1 = document.querySelector("h1")
let h2 = document.querySelector("h2")
let img = document.querySelector("img")
let p = document.querySelector("p")
let bgAudio = document.getElementById("bg-video")
let bgSource = document.getElementById("bgSource")

const getDateDaysAgo = (days) => {
    const date = new Date()
    date.setDate(date.getDate() - days)
    return date.toISOString().split('T')[0]
}



const fetchWeather = async (e) => {
    e.preventDefault()

    try{
        const [currentData , historyData] = await Promise.all  ([  
            fetch(`https://api.weatherapi.com/v1/current.json?key=1251c57f94ad433c82471238232712&q=${input.value}&aqi=yes`)
            .then(res => {
            if(!res.ok) throw new Error('city not found')
            return res.json()
    }),

    fetch(`https://api.weatherapi.com/v1/history.json?key=1251c57f94ad433c82471238232712&q=${input.value}&dt=${getDateDaysAgo(3)}&end_dt=${getDateDaysAgo(1)}`)
       .then(res => {
        if (!res.ok) throw new Error ('History not found')
            return res.json()
       })

    ])



    // const data = await response.json()
    h1.innerText = currentData.current.temp_c + "°C"
    h2.innerText = currentData.location.name
    img.setAttribute('src', "https:" + currentData.current.condition.icon)
    p.innerText = currentData.current.condition.text
    weatherCard.className = "flex my-6 items-center justify-between w-full"
    
    displayHistory(historyData)
    errorHead.className = "hidden"
 
      
      

    } catch (error){
        errorHead.className = "my-4 text-center font-bold text-red-500"
        errorHead.innerText = "please Enter valid City Name"
        
        setTimeout(() => {
            errorHead.className = "hidden"
        }, 2000);
    }
    
form.reset()
}

const displayHistory = (historyData) => {
   if(!historyContainer) return
    historyContainer.innerHTML = '<h3 class = "text-xl font-bold my-4 text-white w-full max-w-[800px] mx-auto">previous 3 days Forecast:</h3>'

    historyData.forecast.forecastday.forEach(day => {
        const dayCard = document.createElement('div')
        dayCard.className = "flex items-center justify-between p-4 bg-gradient-to-r from-blue-100 to-blue-400 rounded-lg  my-2 w-full"

        dayCard.innerHTML = `
       <div>
                <p class="font-semibold">${new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
                <p class="text-sm text-gray-600">${day.day.condition.text}</p>
            </div>
            <div class="flex items-center gap-2">
                <img src="https:${day.day.condition.icon}" alt="weather icon" class="w-12 h-12">
                <div>
                    <p class="font-bold">${day.day.maxtemp_c}°C</p>
                    <p class="text-sm text-gray-600">${day.day.mintemp_c}°C</p>
                </div>
            </div>
        `

          historyContainer.appendChild(dayCard) 
    })
}   


form.addEventListener("submit" , fetchWeather)


// console.log();


function wind_direction(deg) {
    if (deg >= 337.5 || deg < 22.5) return "N";
    else if (deg >= 22.5 && deg < 67.5) return "NE";
    else if (deg >= 67.5 && deg < 112.5) return "E";
    else if (deg >= 112.5 && deg < 157.5) return "SE";
    else if (deg >= 157.5 && deg < 202.5) return "S";
    else if (deg >= 202.5 && deg < 247.5) return "SW";
    else if (deg >= 247.5 && deg < 292.5) return "W";
    else if (deg >= 292.5 && deg < 337.5) return "NW";
}
function wind_direction_icon(direction) {
    switch (direction) {
        case "N": return "⬆️";
        case "NE": return "↗️";
        case "E": return "➡️";
        case "SE": return "↘️";
        case "S": return "⬇️";
        case "SW": return "↙️";
        case "W": return "⬅️";
        case "NW": return "↖️";
        default: return "";
    }

}

async function fetch_weather(city) {
    let apiKey = "90e66fa6c84b91b9d99ee74b22481739";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    let response = await fetch(url);
    let data = await response.json();

    if (data.cod === "404") {
        alert("City not found! Please enter a valid city name.");
        return;
    }
    // Temperature
    let temp = data.main.temp;
    let feels_like = data.main.feels_like;
    const icon_fl = feels_like > 30 ? "🥵" : feels_like < 20 ? "🥶" : "🌤️";
    let temp_min = data.main.temp_min;
    let temp_max = data.main.temp_max;
    let temp_inner = document.getElementById("temp_inner");
    let temp_html = `<p>🌡️Temperature:${temp}</p>
                 <p>${icon_fl}Feels like:${feels_like}</p>
                 <p>🔻Min Temperature:${temp_min}</p>
                 <p>🔺Max Temperature:${temp_max}</p>`
    temp_inner.innerHTML = temp_html;

    // Humidity&Wind
    let humidity = data.main.humidity;
    let wind_speed = data.wind.speed;
    let wind_deg = data.wind.deg;
    let wind_dir = wind_direction(wind_deg);
    let icon_wdr = wind_direction_icon(wind_dir);
    let humidity_inner = document.getElementById("humidity_inner");
    let humidity_html = `<p>💧Humidity:${humidity}%</p>
                        <p>🌬️Wind Speed:${wind_speed}m/s</p>
                        <p>🧭Wind Degree:${wind_deg}°</p>
                        <p>${icon_wdr}Wind Direction:${wind_dir}</p>`;
    humidity_inner.innerHTML = humidity_html;

    // Description
    let description = data.weather[0].description;
    let description_inner = document.getElementById("description_inner");
    let description_html = `<p>📝Description:</p>
                            <p>${description}</p>`;
    description_inner.innerHTML = description_html;


    // description_background
    let bg = document.getElementById("description");
    console.log(bg);
    if (description.includes("clear")) {

        bg.style.backgroundImage = `url('https://imgs.search.brave.com/Rd4CYKpZum_oZfgqaXX8_JM2AvIY70Ig2CkgaJ7AXXU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTMw/ODMwODE5OS9waG90/by9zdW5ueS1kYXku/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PVM5WEVGLVVXLU1R/NnRJS3Z1bklWeWg4/YzE3SEpzZnVIaFBR/MHpydWZZbEk9?${description}')`;
        bg.style.backgroundSize = "cover";

    }
    else if (description.includes("clouds")) {
        let bgi = document.createElement("img");
        bgi.src = `https://imgs.search.brave.com/bgz45CR4l5AwdnUB-HiTpwvfQAkVJXHc4rybkntCBXs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjE2/NTMzMDAwOC9waG90/by93aGl0ZS1mbHVm/ZnktY2xvdWRzLndl/YnA_YT0xJmI9MSZz/PTYxMng2MTImdz0w/Jms9MjAmYz1jSHVz/dy16S3NwRjE3RXhS/OGV2c0F4bmN0YW45/eEFidkR5cFN5UF90/Smo4PQ?${description}`;
        bg.style.backgroundImage = `url('${bgi.src}')`;
        bgi.style.width = "200px";




        bg.style.backgroundSize = "cover";
    }
    else if (description.includes("rain") || description.includes("drizzle")) {
        bg.style.backgroundImage = `url('https://imgs.search.brave.com/amFWSutoy1q0lPQ3JbNKutl_tIJqpA0JolAYi1PPs6o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTMx/MzExMDQ5My9waG90/by9zdG9ybXktY2xv/dWRzLWFuZC10b3Jy/ZW50aWFsLXJhaW4u/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PUVIM3pEeExBMVo4/MDZDR3lEZ0IxOWFN/REhpakxhNHp2dTY0/cWtnUU53LXc9?${description}')`;
        bg.style.backgroundSize = "cover";
    }
    else if (description.includes("storm") || description.includes("thunder")) {
        bg.style.backgroundImage = `url('https://plus.unsplash.com/premium_photo-1726818265070-c08eb719d77c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dGh1bmRlcnN0b3JtfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600?${description}')`;
        bg.style.backgroundSize = "cover";
    }
    else if (description.includes("snow")) {
        bg.style.backgroundImage = `url('https://imgs.search.brave.com/oRUKm85yjwZc7EVnvmilvbpfRd7fhYBlrz4T8MfzsA0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjAw/MTgwMTAxLTAwMS9w/aG90by91c2Etd2Fz/aGluZ3Rvbi1tYXph/bWEtc25vdy1mYWxs/aW5nLW9uLWNhYmlu/LXdpbnRlci5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9WVpD/M2tKbVBxMUZxV0U3/SmRqNHdlUEdnRzdW/N1VnZ09KT0JzQVc3/V2ZmUT0?${description}')`;
        bg.style.backgroundSize = "cover";
    }
    else {
        bg.style.backgroundImage = `url('https://imgs.search.brave.com/C2ncScn0bORiiIoh8LBxFsji-1fjpOxC_vsp9LJLTWw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yZW5k/ZXIuZmluZWFydGFt/ZXJpY2EuY29tL2lt/YWdlcy9pbWFnZXMt/cHJvZmlsZS1mbG93/LzQwMC9pbWFnZXMv/YXJ0d29ya2ltYWdl/cy9tZWRpdW1sYXJn/ZS8yL2ZvZ2d5LW1v/cm5pbmctaW4tdGhl/LWNvdW50cnlzaWRl/LW9mLWNlbmVyaS5q/cGc?${description}')`;
        bg.style.backgroundSize = "cover";
    }




}

let input = document.getElementById("cityInput");
let button = document.getElementById("btn");
button.addEventListener("click", function () {
    let city = input.value;
    fetch_weather(city);
});

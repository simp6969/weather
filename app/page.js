"use client";

import { useEffect, useState } from "react";

export default function LandingPage() {
  const [pageState, setPageState] = useState({});

  useEffect(() => {
    async function ats() {
      await fetch("https://api.ipify.org?format=json")
        .then((response) => response.json())
        .then(async (data) => {
          await fetch(
            "https://api.ipstack.com/" +
              data.ip +
              "?access_key=" +
              process.env.NEXT_PUBLIC_IP_LOCATION_API_KEY
          )
            .then((res) => res.json())
            .then((data) =>
              // setPageState({
              //   ...pageState,
              //   latitude: data.latitude,
              //   longitude: data.longitude,
              //   city: data.city,
              // })
              fetch(
                "https://api.openweathermap.org/data/2.5/weather?lat=" +
                  data.latitude +
                  "&lon=" +
                  data.longitude +
                  "&appid=" +
                  process.env.NEXT_PUBLIC_WEATHER_API_KEY +
                  "&units=metric"
              )
                .then((res) => res.json())
                .then((data) => setPageState({ ...pageState, ...data }))
            );
        })
        .catch((error) => {
          console.error("Error fetching IP:", error);
        });
    }
    ats();
  }, []);
  console.log(pageState);

  function handleWeatherIcon(code) {
    return "https://openweathermap.org/img/wn/" + code + ".png";
  }

  if (pageState.main) {
    return (
      <div className="parent-div">
        <div className="flex gap-[30px]">
          <h1>{pageState.name}</h1>
          <h1 className="text-[#bfa6a8]">{pageState.weather[0].main}</h1>
        </div>
        <div className="flex w-[100%] justify-center items-center gap-[50px]">
          <img
            height={80}
            width={80}
            src={handleWeatherIcon(pageState.weather[0].icon)}
          ></img>

          <div className="flex flex-col">
            <h1>{pageState.main.temp}°</h1>
            <div className="flex gap-[10px]">
              <p>{pageState.main.temp_min}°</p>
              <p>/</p>
              <p>{pageState.main.temp_max}°</p>
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-[15px]">
              <svg
                height={30}
                width={30}
                fill="#fcfbf9"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 512 512"
              >
                <path d="M288 32c0 17.7 14.3 32 32 32l32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128c-17.7 0-32 14.3-32 32s14.3 32 32 32l320 0c53 0 96-43 96-96s-43-96-96-96L320 0c-17.7 0-32 14.3-32 32zm64 352c0 17.7 14.3 32 32 32l32 0c53 0 96-43 96-96s-43-96-96-96L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0c-17.7 0-32 14.3-32 32zM128 512l32 0c53 0 96-43 96-96s-43-96-96-96L32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32z" />
              </svg>
              <p className="text-[30px]">{pageState.wind.speed} m/s</p>
            </div>
            <div className="flex items-center gap-[15px]">
              <svg
                height={30}
                width={30}
                fill="#fcfbf9"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 576 512"
              >
                <path d="M288 0c17.7 0 32 14.3 32 32l0 17.7C451.8 63.4 557.7 161 573.9 285.9c2 15.6-17.3 24.4-27.8 12.7C532.1 283 504.8 272 480 272c-38.7 0-71 27.5-78.4 64.1c-1.7 8.7-8.7 15.9-17.6 15.9s-15.8-7.2-17.6-15.9C359 299.5 326.7 272 288 272s-71 27.5-78.4 64.1c-1.7 8.7-8.7 15.9-17.6 15.9s-15.8-7.2-17.6-15.9C167 299.5 134.7 272 96 272c-24.8 0-52.1 11-66.1 26.7C19.4 310.4 .1 301.5 2.1 285.9C18.3 161 124.2 63.4 256 49.7L256 32c0-17.7 14.3-32 32-32zm0 304c12.3 0 23.5 4.6 32 12.2l0 114.3c0 45-36.5 81.4-81.4 81.4c-30.8 0-59-17.4-72.8-45l-2.3-4.7c-7.9-15.8-1.5-35 14.3-42.9s35-1.5 42.9 14.3l2.3 4.7c3 5.9 9 9.6 15.6 9.6c9.6 0 17.4-7.8 17.4-17.4l0-114.3c8.5-7.6 19.7-12.2 32-12.2z" />
              </svg>
              <p className="text-[30px]">{pageState.main.humidity}%</p>
            </div>
            <div className="flex items-center gap-[15px]">
              <svg
                height={30}
                width={30}
                fill="#fcfbf9"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 384 512"
              >
                <path d="M192 512C86 512 0 426 0 320C0 228.8 130.2 57.7 166.6 11.7C172.6 4.2 181.5 0 191.1 0l1.8 0c9.6 0 18.5 4.2 24.5 11.7C253.8 57.7 384 228.8 384 320c0 106-86 192-192 192zM96 336c0-8.8-7.2-16-16-16s-16 7.2-16 16c0 61.9 50.1 112 112 112c8.8 0 16-7.2 16-16s-7.2-16-16-16c-44.2 0-80-35.8-80-80z" />
              </svg>
              {pageState.rain ? (
                <p className="text-[30px]">{pageState.rain}%</p>
              ) : (
                <p className="text-[#e88987]">unavailable</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
}

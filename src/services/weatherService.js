export const getWeather = async (city) => {

  const response = await fetch(

    `https://goweather.herokuapp.com/weather/${city}`

  );

  const data = await response.json();

  return data;
};
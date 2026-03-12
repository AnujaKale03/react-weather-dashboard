export const saveSearchHistory = (city) => {

  let history = JSON.parse(localStorage.getItem("history")) || [];

  if (!history.includes(city)) {
    history.unshift(city);
  }

  history = history.slice(0,5);

  localStorage.setItem("history", JSON.stringify(history));
};

export const getSearchHistory = () => {
  return JSON.parse(localStorage.getItem("history")) || [];
};
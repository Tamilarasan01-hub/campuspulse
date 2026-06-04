const axios = require("axios");

const fetchCategoryNews = async (query) => {
  try {
    const apiKey = process.env.GNEWS_API_KEY;

    const url = `https://gnews.io/api/v4/search?q=${query}&lang=en&max=5&apikey=${apiKey}`;

    const response = await axios.get(url);

    return response.data.articles;
  } catch (error) {
    console.error(error.message);
    return [];
  }
};

module.exports = { fetchCategoryNews };
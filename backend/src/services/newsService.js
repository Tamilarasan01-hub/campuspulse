const axios = require("axios");

const fetchNews = async () => {
  try {
    const apiKey = process.env.GNEWS_API_KEY;

    const url = `https://gnews.io/api/v4/search?q=technology OR ai OR internship&lang=en&max=5&apikey=${apiKey}`;

    const response = await axios.get(url);

    return response.data.articles;
  } catch (error) {
    console.error("Error fetching news:", error.message);
    return [];
  }
};

module.exports = { fetchNews };
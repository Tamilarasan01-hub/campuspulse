const { fetchNews } = require("../services/newsService");

const getNews = async (req, res) => {
  try {
    const articles = await fetchNews();

    const formattedNews = articles.map((article) => ({
      title: article.title,
      category: "Technology",
      description: article.description,
      image: article.image,
      url: article.url,
      publishedAt: article.publishedAt,
    }));

    res.json({
      success: true,
      count: formattedNews.length,
      news: formattedNews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch news",
    });
  }
};

module.exports = { getNews };
const { fetchCategoryNews } = require("../services/newsService");

const getCategoryNews = async (req, res) => {
  try {
    const category = req.params.category;

    const categoryQueries = {
      ai: "artificial intelligence OR openai OR machine learning",
      internships: "software internship OR engineering internship",
      placements: "hiring OR campus placement OR recruitment",
      coding: "programming OR javascript OR python OR react",
      startups: "startup funding OR startup technology",
    };

    const query =
      categoryQueries[category] ||
      "technology";

    const articles =
      await fetchCategoryNews(query);

    const news = articles.map((article) => ({
      title: article.title,
      description: article.description,
      image: article.image,
      url: article.url,
      publishedAt: article.publishedAt,
      category,
    }));

    res.json({
      success: true,
      category,
      count: news.length,
      news,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getCategoryNews,
};
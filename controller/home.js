exports.homePage = (req, res) => {
  res.render("stores/home", { title: "DBMS Project - Home",currentPage: 'home' });
};

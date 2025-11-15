// Events Controller

exports.eventsPage = (req, res) => {
  res.render("stores/events", { title: "Our Events - DBMS Project",currentPage: 'events' });
};

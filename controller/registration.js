const reg = require("../model/Registration");

exports.registrationPage = (req, res) => {
  res.render("stores/registration", {
    title: "Register - DBMS Project",
    message: null,
    currentPage: 'registration'
  });
};

exports.postregistratione = (req, res) => {
  const { eventName, teamSize, leaderName, email, phone, organization, member2, member3, member4 } = req.body;

  const registrationData = {
    event_type: eventName,
    team_leader_name: leaderName,
    email,
    contact_number: phone,
    institution: organization || null,
    team_member_2: member2 || null,
    team_member_3: member3 || null,
    team_member_4: member4 || null
  };

  reg.create(registrationData, (err, registrationId) => {
    if (err) {
      console.error("Error saving registration:", err);
      return res.status(500).json({ message: "Database error" });
    }

    console.log("Registration successful with ID:", registrationId);

    res.render("stores/registration", {
      title: "Registration Successful",
      message: `Your registration was successful! Your registration ID is ${registrationId}.`,
    });
  });
};

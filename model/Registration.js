const db = require("../config/db");

const Registration = {};

// Create a new registration
Registration.create = (data, callback) => {
  const sql = `
    INSERT INTO event_registrations
      (event_type, team_leader_name, email, contact_number, institution, team_member_2, team_member_3, team_member_4)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    data.event_type,
    data.team_leader_name,
    data.email,
    data.contact_number,
    data.institution || null,
    data.team_member_2 || null,
    data.team_member_3 || null,
    data.team_member_4 || null
  ];

  db.query(sql, values, (err, result) => {
    if (err) return callback(err);
    callback(null, result.insertId);
  });
};

module.exports = Registration;

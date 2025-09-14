const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox", // Change to "live" for production
  client_id: "AWf9Mc5LsAA-G1b7zaVQ83Y6es3j_K5ET7qrhja4DBVta3pt8xxdrFt0Ofn0BKZAjIMJI6HfnOB5MaHy",
  client_secret: "EAWbugASOEdKewNAlgpcQSsKwOqSvPvXzqtveMZee-Gw67Q8FZtix_7KdUF3n_JShpa-Q9l43EJ_HGrl",
});

module.exports = paypal;

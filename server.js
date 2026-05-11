const express = require("express");
const cors = require("cors");
const Stripe = require("stripe");

const app = express();

app.use(cors());
app.use(express.json());

require('dotenv').config();

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

console.log(process.env.STRIPE_SECRET_KEY);

app.post("/create-checkout-session", async (req, res) => {

  const session = await stripe.checkout.sessions.create({

    payment_method_types: ["card", "pix"],

    line_items: [
      {
        price_data: {
          currency: "brl",
          product_data: {
            name: req.body.product
          },
          unit_amount: req.body.amount
        },
        quantity: 1
      }
    ],

    mode: "payment",

    success_url: "http://localhost:5500/sucesso.html",

    cancel_url: "http://localhost:5500/cancelado.html"
  });

  res.json({ url: session.url });

});

app.listen(3000, () => {
  console.log("Servidor rodando");
});
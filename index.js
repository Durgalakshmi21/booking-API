import express from "express";
const app = express();
const PORT = 5001;

app.use(express.json());


let bookings = [
  { id: 1, name: "Brunda", email: "brunda@gmail.com", eventName: "Synergia 2025" },
  { id: 2, name: "Nithin", email: "nithin@gmail.com", eventName: "Synergia 2025" },
  { id: 3, name: "Durga", email: "durga@gmail.com", eventName: "Synergia 2025" },
];


app.get("/bookings", (req, res) => {
  res.status(200).json(bookings);
});


app.post("/bookings", (req, res) => {
  const { name, email, eventName } = req.body;
  if (!name || !email || !eventName) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newBooking = { id: bookings.length + 1, name, email, eventName };
  bookings.push(newBooking);

  res.status(201).json({
    message: "Booking created successfully",
    booking: newBooking,
  });
});


app.get("/bookings/:id", (req, res) => {
  const booking = bookings.find(b => b.id === parseInt(req.params.id));
  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }
  res.status(200).json(booking);
});

app.put("/bookings/:id", (req, res) => {
  const index = bookings.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  const { name, email, eventName } = req.body;
  if (!name || !email || !eventName) {
    return res.status(400).json({ message: "All fields are required" });
  }

  bookings[index] = { ...bookings[index], name, email, eventName };

  res.status(200).json({
    message: "Booking updated successfully",
    booking: bookings[index],
  });
});

// ✅ Delete a booking
app.delete("/bookings/:id", (req, res) => {
  const index = bookings.findIndex(b => b.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Booking not found" });
  }

  bookings.splice(index, 1);
  res.status(200).json({ message: "Booking deleted successfully" });
});

// ✅ Start server
app.listen(PORT, () =>
  console.log(` Synergia Booking API running at http://localhost:${PORT}`)
);

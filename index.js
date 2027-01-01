import e from "express";

const app = e();

app.use("/", (req, res) => {
  res.send({ message: "Server is Healthy." });
});

// app.use("/health", (req, res) => {
//   res.send({ message: "100%" });
// });

const port = process.env.port || 5678;

const server = app.listen(port, () => {
  console.log(`Server is running in http://localhost:${port}/`);
});

server.on("error", (err) => {
  console.error(`${err.message}`);
});

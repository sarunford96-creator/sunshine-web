// ===============================
// Sunshine Web Control (Render-ready)
// ===============================

const express = require("express");
const app = express();

// -------------------------------------------------
// Render จะกำหนด PORT มาให้เอง
// ถ้าไม่มี (รันในเครื่อง) จะใช้ 3000
// -------------------------------------------------
const PORT = process.env.PORT || 3000;

// -------------------------------------------------
// หน้าเว็บหลัก
// -------------------------------------------------
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sunshine Pair PIN</title>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #0f172a;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.container {
  background: #020617;
  padding: 25px;
  border-radius: 12px;
  width: 320px;
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
}

h2 {
  text-align: center;
  margin-bottom: 20px;
}

button {
  width: 100%;
  padding: 14px;
  margin-bottom: 12px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: #2563eb;
  color: white;
}

button:hover {
  background: #1d4ed8;
}

.footer {
  text-align: center;
  font-size: 12px;
  color: #94a3b8;
  margin-top: 10px;
}
</style>
</head>

<body>
  <div class="container">
    <h2>Sunshine Pair PIN</h2>

    <button onclick="openPin('https://192.168.1.101:2101/pin')">
      COM F1
    </button>

    <button onclick="openPin('https://192.168.1.102:2201/pin')">
      COM F2
    </button>

    <div class="footer">
      Sunshine Control Panel
    </div>
  </div>

<script>
function openPin(url) {
  window.open(url, '_blank');
}
</script>

</body>
</html>
  `);
});

// -------------------------------------------------
// Start Server
// -------------------------------------------------
app.listen(PORT, () => {
  console.log("Sunshine Web running on port " + PORT);
});

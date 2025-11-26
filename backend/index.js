const express = require('express');
const app = express();
app.use(express.json());

app.get('/api/parks', (req, res) => {
  res.json([{id:1,name:'MBK'},{id:2,name:'ประตูน้ำ'}]);
});

app.listen(3000, () => console.log('API running on http://localhost:3000'));

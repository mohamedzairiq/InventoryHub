const express = require('express');
const app = express();
app.use(express.json());

let inventory = [];

app.get('/api/items', (req,res)=>{
    res.json({success:true,data:inventory});
});

app.post('/api/items', (req,res)=>{
    const item = req.body;
    inventory.push(item);
    res.json({success:true,message:"Item added",data:item});
});

app.put('/api/items/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    inventory[id] = req.body;
    res.json({success:true,message:"Item updated"});
});

app.delete('/api/items/:id', (req,res)=>{
    const id = parseInt(req.params.id);
    inventory.splice(id,1);
    res.json({success:true,message:"Item deleted"});
});

app.listen(3000, ()=>console.log("Server running on port 3000"));

const mongoose = require('mongoose');
const chat = require("./models/chat.js");

main().then(()=>{
  console.log("connection sucsessful")
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsap');
}

let chats = [{ 
  from: "amit",
  to: "priya",
  msg: "give me a pen",
  created_at: new Date(),
},
{
from: "rajesh",
  to: "dilip",
  msg: "i am big fan of urs",
  created_at: new Date(),
},

{
from: "sashi",
  to: "priyam",
  msg: "do u know",
  created_at: new Date(),
},
{
  from: "madhu",
  to: "mina",
  msg: "nice movie",
  created_at: new Date(),} 
]
  chat.insertMany(chats);
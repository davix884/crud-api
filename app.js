const express = require ['express'];
const app = express();
app.use[express.json()]; //to parse json bodies 

let todos=[
{id:1,task:'learn node.js',completed:false},
{id:2,task:'build crud api ',completed:false},

];


//get all read

app.get('/todos',(req,res)=>{

res.status(200).json(todos); ///sending the array as json 

});


//post new-create 


app.get('/todos',(req,res)=>{
const newTodo={id:todo.length+1, ...req.body}; ///Auto id 
todos.push(newTodo);

res.status(200).json(todos); ///sending the array as json 

});








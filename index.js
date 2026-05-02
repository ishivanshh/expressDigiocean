import express from 'express';
import 'dotenv/config';
import logger from "./loggers.js";
import morgan from "morgan";


const app = express()
const port = process.env.PORT || 3000
app.use(express.json());

const morganFormat = ":method :url :status :response-time ms";

app.use(
    morgan(morganFormat, {
      stream: {
        write: (message) => {
          const logObject = {
            method: message.split(" ")[0],
            url: message.split(" ")[1],
            status: message.split(" ")[2],
            responseTime: message.split(" ")[3],
          };
          logger.info(JSON.stringify(logObject));
        },
      },
    })
  );
  

  
let teaData = []
let nextId = 1

app.post('/teas', (req , res) => {
    logger.info('Creating a new tea');
    const {name , price} =  req.body;
    const newTea = {id : nextId++ , name , price};
    teaData.push(newTea);
    res.status(201).send(newTea);
});

app.get('/' , (req , res) => {
    res.status(200).send('Welcome to the tea shop');
});

app.get('/getAllTeas', (req , res) => {
    logger.warn('Getting all teas');
    res.status(200).send(teaData);
});

app.get('/getTeaById/:id', (req , res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));
    if(!tea){
        return res.status(404).send('Tea not found');
    }
    res.status(200).send(tea);
});

app.put('/updateTea/:id', (req , res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id));

    if(!tea){
        return res.status(404).send('Tea not found');
    }
    const {name , price } = req.body;
    tea.name = name 
    tea.price = price 
    res.status(200).send(tea)
});

app.delete('/deleteTea/:id' , (req , res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id));

    if(index === -1){
        return res.status(404).send('Tea not found');
    }
    teaData.splice(index , 1);
    res.status(200).send('Tea deleted successfully');
});
app.listen(port , () => {
    console.log(`Server is running on port ${port}`)
});


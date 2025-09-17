import express from "express";
import morgan from "morgan";
import cors from "cors";

const app = express();
const port=3210;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

//dane
let dane=[
    {id:1, imie:"Amma", nazwisko:"Malinmowska", pensja: 9283.00, wydział: "Marketing"},
    {id:2, imie:"Krzysztof", nazwisko:"Koicki",  pensja: 11453.00, wydział: "Logistyka"}
];

//funkcje middleware:

function recEmployee(req,res,next){
    const newEmp = req.body;
    req.newEmpRecord = {
        id:dane.length+1,
        imie: newEmp.empImie,
        nazwisko:newEmp.empNazwisko,
        pensja:newEmp.empWynagrodzenie,
        wydział:newEmp.empStanowisko
    };
    next();
}
function addEmployee(req,res){
    //zapis:
    const newRecord = req.newEmpRecord;
    console.log(newRecord);
    dane.push(newRecord);
    //odpowiedz do klienta:
    res.status(200).json({message:"Dodano nowego pracownika!", pracownik: newRecord})

}

app.post('/pracownik_add', recEmployee, addEmployee);


//endpointy
/*app.post('/pracownik_add', (req,res)=>{
 const newEmp = req.body;
 console.log('Odebrano dane nowego pracownika: ', newEmp);
 //odpowiedz do klienta:
 res.status(200).json({message:"Pracownik przesłany poprawnie! " , dane: newEmp})
});*/


app.get('/pracownik_get', (req,res)=>{
    try{
        res.status(200).json(dane);
    }
    catch{
        res.status(500).json({error: "Bład serwera w dostepie do danych!"})
    }
});

app.get('/pracownik_search/:id',(req,res)=>{
    const pracownikID = parseInt(req.params.id);
    console.log("ID szukanego pracownika: ", pracownikID);
    //szukanie pracownika po ID i wyslanie danych na frontend:
    let pracownik = dane.find((cursor)=>cursor.id===pracownikID);
    //odesłanie danych do frontendu:
    if(pracownik){
        res.status(200).json({message: "Znaleziono pracownika", pracownik})
    }
    else{
        res.status(404).json({message: "Nie znaleziono danych"})
    }

});


app.listen(port, ()=>{
    console.log("Serwer działa na porcie numer: " + port);
});
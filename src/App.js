
import './App.css';
import { useState, useEffect } from 'react';


function App() {

const [empData, setEmpData]=useState({
  empImie: "",
  empNazwisko: "",
  empWynagrodzenie: 0.00,
  empStanowisko: ""
});

const [empList, setEmpList]=useState([]);

useEffect(()=>{
  getAllEmployees();
},[]);

  //dane do wysłania:
  const pracownik={"imie":"Piotr", "nazwisko":"Nowak", "wynagrodzenie":9540.75, "stanowisko":"HR"}
  //funkcja wysyłająca dane do serwera:
  const sendDataToBackend=(e)=>{
    e.preventDefault();
    fetch('http://localhost:3210/pracownik_add',{
      method: "POST",
      headers:{
        'Content-Type':'application/json'
      },
      body: JSON.stringify(empData)
    })
    .then(response=>{
      if(response.ok && response.status===200){
        return response.json();
      }
    })
    .then(data=>{
      console.log("Odpowiedz serwera: ", data);
      alert(data.message);
    })
    .catch(err=>{
      console.log("Brak danych zwrotnych od serwera!");
    })
  }

//funkcja pobierająca dane z serwera:

/*
const GetData=()=>{
  fetch('http://localhost:3210/pracownik_get',{
      method: "GET",
      headers:{
        'Content-Type':'application/json'
      },
    })
    .then(response=>{
      if(response.ok && response.status===200){
        return response.json();
      }
    })
    .then(data=>{
      console.log("Odpowiedz serwera: ", data);
      alert(data.message);
    })
    .catch(err=>{
      console.log("Brak danych zwrotnych od serwera!");
    })
}
    */

//funkcja pobierająca dane z serwera:
const getAllEmployees=()=>{
  fetch('http://localhost:3210/pracownik_get',{
    method:"GET",
    headers:{
      'Content-Type':'application/json'
    },
    mode:"cors",
    cache:"no-store"
  })
  .then(response=>{
    if(response.ok && response.status === 200)
    {
      return response.json();
    }
  })
  .then(data=>{
    //console.log(data);
    setEmpList(data);
  })
}

//funkcja pobierajaca dane z serwera na podstawie parametru:
const szukajPracownika=()=>{
  fetch('http://localhost:3210/pracownik_search/2' , {
    method: "GET",
    headers:{
      'Content-Type':'application/json'
    },
    mode: "cors",
    cache: "no-store"
  })
  .then(response=>{
    if(!response.ok){
      console.log("Błąd serwera!" + response.status);
    }
    return response.json();
  })
  .then(data=>{
    console.log("Dane szukanego pracownika: " + JSON.stringify(data));
  })
}


  return (
    <>
    <div className="App">
      <button onClick={getAllEmployees}> Pobierz dane</button>
      <button onClick={szukajPracownika}>Wyszukaj</button>
    </div>
    <div>
        <form onSubmit={sendDataToBackend}>
          <input type="text" value={empData.empImie} onChange={(e)=>setEmpData({...empData, empImie:e.target.value})}></input>
          <input type="text" value={empData.empNazwisko} onChange={(e)=>setEmpData({...empData, empNazwisko:e.target.value})}></input>
          <input type="text" value={empData.empWynagrodzenie} onChange={(e)=>setEmpData({...empData, empWynagrodzenie:e.target.value})}></input>
          <input type="text" value={empData.empStanowisko} onChange={(e)=>setEmpData({...empData, empStanowisko:e.target.value})}></input>
          <input type="submit" value="Dodaj nowego pracownika"></input>
        </form>
    </div>
          <h2>Pracownicy firmy:</h2>
    <ul>
      {
        empList.map((prac, idx)=>(
          <li key={idx}>{prac.imie} {prac.nazwisko}, {prac.pensja}</li>
        ))
      }
    </ul>
    </>
  );
}

export default App;

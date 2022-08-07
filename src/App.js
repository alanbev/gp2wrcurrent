import React, { useState } from 'react';
import SymptomForm from './routes/SymptomForm.js';
import { HashRouter, Route, Routes } from 'react-router-dom'
import Report from './routes/report.js';
import ColorectalForm from './routes/colorectalForm.js'
import NonTwrForm from './routes/nonTWRref'
import Outcome from './routes/outcome.js';


function App(props) {

  const [formData, setFormData] = useState();
  const [outcomeData,setOutcomeData] = useState()
  const [melanomaSevenPoint, setMelanomaSevenPoint]= useState()
 
  return (
    <HashRouter>
      <Routes> {/* The Switch decides which component to show based on the current URL.*/}
        <Route exact path='/' element={< SymptomForm setFormData={setFormData} setMelanomaSevenPoint={setMelanomaSevenPoint}/>}></Route>
        <Route exact path='/Report' element={<Report formData={formData}  setOutComeData={setOutcomeData}melanomaSevenPoint={melanomaSevenPoint}/> }></Route>
        <Route exact path='/Outcome' element={<Outcome formData={outcomeData} />}></Route>
        <Route exact path='/colorectal' element={<ColorectalForm formData={formData} />}></Route>
        <Route exact path='//nonTWR' element={<NonTwrForm formData={formData} />}></Route>
      </Routes>
    </HashRouter>)
}

export default App

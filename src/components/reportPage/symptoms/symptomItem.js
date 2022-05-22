import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Paper, Typography } from '@mui/material';
import symptomsIndex from '../../../symptom lists/symptomsIndex';
import symptomHandler from '../../../utilities/symptomHandler';
import { color } from '@mui/system';
import SymptomModal from './SymptomModal';

function SymptomItem(props)
{
const [opened,setOpened] = useState(false)
const [symptomObject,setSymptomObject]=useState({})
const [modalOpen, setModalOpen]= useState(false)

useEffect(()=>{
let returnvalue=symptomHandler.createSymptomObject(props.symptom)
setSymptomObject(returnvalue)
},[props.symptom])

const clickFunction=(e)=>
    {
    setModalOpen(true);
    setOpened(true)
    }


return(<>
    <Box>
    <Typography variant='subtext' >
        {symptomObject.symptomText}
 </Typography>
 <Button  size="small" variant='contained' sx={{margin:1,  backgroundColor:(opened? "green" :"red")}} onClick={clickFunction}>Add Info.</Button>
</Box>
 <SymptomModal open={modalOpen} symptom = {symptomObject["symptomText"]} modalOpen={modalOpen} setModalOpen={setModalOpen}/>
</>
)








}

export default SymptomItem

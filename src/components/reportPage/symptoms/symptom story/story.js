import React, { useState, useEffect, useContext, useRef } from 'react';
import { Box, Paper, Typography, Alert } from '@mui/material';
import { SymptomDetailsContext } from '../../../../utilities/context.js'
import symptomHandler from '../../../../utilities/symptomHandler.js';


function Story() { 
const {extraSymptomDetails, setExtraSymptomDetails} = useContext(SymptomDetailsContext) 
 


let [text, setText] = useState("")

useEffect(()=>{setText(symptomHandler.writeSymptomText(extraSymptomDetails))})

    return ( <Box>
<Typography varient="subtext3">{text}</Typography>


    </Box>)
}

export default Story
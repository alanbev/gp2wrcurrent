import React, { useState, useEffect, useContext } from 'react';
import { Box, Typography } from '@mui/material';
import { SymptomDetailsContext } from '../../../../utilities/context.js'
import symptomHandler from '../../../../utilities/symptomHandler.js';
import storyCore from '../../../../utilities/Story/storyCore.js';


function Story(props) { 
const {extraSymptomDetails, setExtraSymptomDetails} = useContext(SymptomDetailsContext) 
 


let [text, setText] = useState("")

useEffect(()=>{setText(storyCore.writeSymptomText(extraSymptomDetails, props.melanomaSevenPoint, props.idaValues))})
console.log(props.melanomaSevenPoint)
    return ( <Box>
<Typography varient="subtext3">{text}</Typography>


    </Box>)
}

export default Story
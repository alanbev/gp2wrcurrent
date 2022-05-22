import React from "react";
import { Box, Paper, Typography, Alert } from '@mui/material';
import "../../../css/report.css"
import SymptomItem from "./symptomItem";


function SymptomBox(props){
const symptomItems=props.formData.symptomList.map((symptom, index)=><SymptomItem symptom={symptom} key={index}/>)

return(
    <Paper sx={{padding:"15px", margin:"15px"}}>
      <Alert sx={{ mb: 1 }} severity='warning'>Section under Development</Alert>
    <Typography variant="subtext">
    You have indicated that the patient has the following symptoms.  You may want to provide additional information on some of these using the "Add Info" Buttons next to each symptom.
    </Typography>
    <Box>
      {symptomItems}
    </Box>
  </Paper>

)
}

export default SymptomBox
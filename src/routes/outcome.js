import '../css/App.css';
import '../css/outcome.css';
import React, { useState, useEffect, useRef, useLayoutEffect}from'react';
import { Grid, Box, Paper, Typography, Button, Alert } from  '@mui/material';
import PatientDetails from '../components/outcomePage/patientDetails';
import ListItem from '../components/outcomePage/listItem';

function Outcome(props) {
console.log(props.outcomeData)
const [outcome , setOutcome] = useState(props.outcomeData)
console.log(outcome)

let investigationsForDisplay = {}
for (let investigationType in outcome.investigations)
    {
    investigationsForDisplay[investigationType] = outcome.investigations[investigationType].map((eachInvestigation, key)=><ListItem item={eachInvestigation} key={key} />)
    }

    return (<Box margin={2} >

<Alert sx={{ mb: 1 }} severity='warning'>Section under Development</Alert>
<Grid container>

    <Grid item marginBottom={2} xs={12} >
    <Paper elevation={5}>
    <Typography variant='h4'>
    Patient Details
    </Typography>
    <Box className="outcomeBox">
    <PatientDetails/>
    </Box>
    </Paper>
    </Grid>


    <Grid item xs={12} >
    <Grid container marginBottom={2} spacing={2}>
    </Grid></Grid>



    <Grid item xs={12}>

        <Grid container marginBottom={2} spacing={2}>

            <Grid item xs ={12} sm={6}>
            <Paper elevation={5}>
            <Typography variant='h4'>
                Rapid Diagnostic Clinic Pathways
            </Typography>
            <Box className="outcomeBox">
                <span> RDS pathways go here</span>
            </Box>
            </Paper>
            </Grid>

            <Grid item xs={12} sm={6}>
            <Paper elevation={5}>
            <Typography variant='h4'>
                Non Cancer Clinic Pathways
            </Typography>
            <Box className="outcomeBox">
                <span> Non Cancer clinic referals go here</span>
            </Box>
            </Paper>
            </Grid>

        </Grid>
    </Grid>

    <Grid item xs={12}>
    <Grid container marginBottom={2} spacing={2}>

        <Grid item xs ={12} sm={4}>
        <Paper elevation={5}>
        <Typography variant='h4'>
        Bloods Tests
        </Typography>
        <Box className="outcomeBox">
        {investigationsForDisplay["blood"]}
        </Box>
        </Paper>
        </Grid>

        <Grid item xs ={12} sm={4}>
        <Paper elevation={5}>
        <Typography variant='h4'>
      Urine Tests
        </Typography>
        <Box className="outcomeBox">
        {investigationsForDisplay["urine"]}
        </Box>
        </Paper>
        </Grid>

        <Grid item xs ={12} sm={4}>
        <Paper elevation={5}>
        <Typography variant='h4'>
        Stool Tests
        </Typography>
        <Box className="outcomeBox">
        {investigationsForDisplay["stool"]}
        </Box>
        </Paper>
        </Grid>
        <Grid item xs={12} sm={4}>
        <Paper elevation={5}>
        <Typography variant='h4'>
        Radiology
        </Typography>
        <Box className="outcomeBox">
        {investigationsForDisplay["imaging"]}
        </Box>
        </Paper>
        </Grid>

        <Grid item xs={12} sm={4}>
        <Paper elevation={5}>
        <Typography variant='h4'>
        Endoscopy
        </Typography>
        <Box className="outcomeBox">
        {investigationsForDisplay["endoscopy"]}
        </Box>
        </Paper>
        </Grid>

    </Grid>

    <Grid item xs={12}>
    <Paper elevation={5}>
    <Typography variant='h4'>
    Clinical History
    </Typography>
    <Box className="outcomeBox">
    <span> {outcome.story}</span>
    </Box>
    </Paper>
    </Grid>

</Grid>


</Grid>
    <Button variant='contained' sx={{marginRight:4}}>Submit to e-referals</Button>
    <Button variant='contained'>Print Outcome </Button>
    </Box>)
}

export default Outcome;
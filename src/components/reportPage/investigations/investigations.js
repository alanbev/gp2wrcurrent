import React, { useContext } from "react";
import {Formik, Form} from "formik";
import investigationSorter from "../../../utilities/investigations/investigationProcessor";
import InvestigationTypeBlock from './InvestigationTypeBlock.js'
import { Box, Paper } from '@mui/material';
import "../../../css/report.css"
import { SymptomDetailsContext } from '../../../utilities/context.js'

function Investigations(props){
    
    const {ixList,setIxList,} = useContext(SymptomDetailsContext) 
    let uniqueInvestigations=[...new Set(props.formData.investigations)]

    const investigationsArray = investigationSorter(uniqueInvestigations)

    let initialValues= investigationsArray

    let investigationsBlock=[]
    let allInvestigations=[]
    let key=0
    for (let typeOfInvestigation in investigationsArray)
        {
        let listOfInvestigations=Object.keys(investigationsArray[typeOfInvestigation])
        investigationsBlock=<InvestigationTypeBlock typeOfInvestigation={typeOfInvestigation} listOfInvestigations={listOfInvestigations}
        initialValues={initialValues}
        key={key}/>
        allInvestigations.push(investigationsBlock)
        key ++
        }
    
    const onSubmit=(values)=>
        {console.log("investigations",values)
        setIxList(values)
        }

    let displayOption =(uniqueInvestigations.length===0 ? "hidden" :"investigationsBlock")
    return (
        <main>
        <Paper id={displayOption}>
        <Box> NICE recommends considering the following investigations (see individual pathway recommendations above). Please note these may not be performed in secondary care if they are not relevant to a specialty you have made a two week referal to and you should therefore consider arranging these now. Select the investigations you feel are appopraite and click Submit
        </Box>
        
        <Formik
        initialValues={initialValues}
        onSubmit={onSubmit}
        >

        <Form>
        <div id="allInvestigationsHolder">
        {allInvestigations}  

        </div>
        <input type="submit"/>
        </Form>
        </Formik>
        </Paper>
        </main >
        )
}

export default Investigations
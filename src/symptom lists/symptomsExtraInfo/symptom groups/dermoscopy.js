const dermoscopy =[

    {label:"Site",
    controlType:"text",
    options:[]
    },

    {label: "Features:",
    controlType: "checkbox group extra wide",
    options: ["Atypical network", "Peripheral lines", "Pseudopods", "Soft white lines","Irreg. brown /black dots or clods", "Grey-blue structures", "Structureless areas", "Atypical vascular pattern", "Multicomponent"]
    },

    {label: "Description",
    controlType: "text area",
    options: []
    },

    { label:"Present for several:",
    controlType:"radio button",
    options:["Days", "Weeks","Months","Years"]
    }
    
]

export default dermoscopy
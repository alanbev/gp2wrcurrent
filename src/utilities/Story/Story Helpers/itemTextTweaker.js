const itemTextTweaker=(element,itemText)=>
//handles minor changes to individual items of structured data in the forms to suit text i.e not needing dedicated module to process the form return. More extensive changes are handled by modules in folder "non standard element processors"
{
    console.log(element["symptom"])
if (itemText === " smear" || itemText === " trace")
    {
    itemText =`a ${itemText} of`
    }

if ((Object.keys(element).includes("Size_(cm)") || Object.keys(element).includes("Size (cm)"
)) && !isNaN(itemText))
    {
    itemText = ` a ${itemText}cm`
    }

if (element["symptom"] ==="Unexplained fever" && !isNaN(itemText))
    {
    itemText = ` with a temperature up to ${itemText} degrees celcius`
    }
    

else if (itemText === " other abdominal mass")
    {
    itemText = " abdominal mass"
    }

else if (element["symptom"] ==="Haematemesis" && (itemText.includes("blood") || itemText.includes("coffee")))
    {
    itemText = ` containing ${itemText}`  
    }

else if (element["symptom"] === "Rectal Bleeding" && (itemText.includes("blood")))
    {
    itemText = ` with ${itemText}`  
    }

else if  (itemText ===" rectal or anal mass / ulcer") 
    {itemText=""
    itemText += (element["Involving"] === "" ? " rectal or anal" : "")

    itemText += (element["Type_of_lesion"] ==="" ? " mass or ulcer" : "")
    }

else if (itemText === " hist of recurrent / frequent utis")
{
itemText = " recurrent UTIs" 
}

else if (itemText === " urinary frequency / urgency")
    {
    itemText = " urinary"
    if (element["Problem:"] === "")
        {
        itemText += " frequency & urgency"
        } 
    }

else if (itemText === " urinary hesitancy / retention / nocturia")
    {
    itemText = " urinary"
    if (element["Problem:"] === "")
        {
        itemText += " hesitancy, retention & nocturia"
        } 
    }

else if (itemText.includes(" blood clots"))
    {
    itemText = ` with ${itemText}`
    }

else if (element["symptom"] === "Erectile dysfunction")
    {
     if (element["Occurance:"] !== "")
        {
        if (itemText === " always") 
            {
            itemText = " persistent"
            }
        else if (itemText === " intermittently")
            {
            itemText = " intemittent"
            }
        }

    if (element["Nocturnal_erections:"] !== "")
        {
        if (itemText === " yes") 
            {
            itemText =  " with nocturnal erections"
            }
        else if (itemText === " no")
            {
            itemText = " with no nocturnal erections"
            }
        }
    }

else if (element["symptom"] === "Other unexplained or persistent testicular symptoms")
    {
    if (itemText === " other unexplained or persistent testicular symptoms")
        {
        itemText = " testicular symptoms"
        }

    else if (itemText.length > 9)
        {
        itemText = ` described as "${itemText}"`
        }
    } 

else if (itemText === " untreated sti")
    {
    if(element["Infective_agent"] === "")
        {
        itemText= " an untreated STI"
        }
    else
        {
        itemText= " untreated"
        }
    }

else if (element["symptom"] === "Penile mass / ulcer")
    {
    if (element["Area_involved"] !== "")
        {
        if (["base", "shaft", "glans", "foreskin"].some((item)=>{return itemText.includes(item)}))
            {
            itemText = ` involving the ${itemText}`
            }
        }
    if (itemText === " penile mass / ulcer")
        {
        itemText = " penile"
        if (element["Mass_or_Ulcer"] === "")
            {
            itemText += " mass or ulcer"
            } 
                 
        }
    }

else if (element["symptom"] === "Unexplained or persistent foreskin / glans symptoms")
    {
    if (itemText === " unexplained or persistent foreskin / glans symptoms")
        {
        if (element["Involving:"]=== "")
            {
            itemText =  "foreskin / glans symptoms"
            }
        else
            {
            itemText = " symptoms"
            } 
        if (element["Description"] !== "")
            {
            itemText += " described as"
            }  
        }
    }

else if (element["symptom"] === "Unexplained Vaginal Discharge")
    {
    if (itemText === " unexplained vaginal discharge")
        {
        itemText = " vaginal discharge"
        }
    if (itemText === " yes")
        {
        itemText = " with blood staining"
        }
    else if (itemText === " no")
        {
        itemText = " with no blood staining"
        }   
    } 

else if (element["symptom"] === "Post menopausal bleeding"  && itemText.includes(" blood"))
    {
    itemText = ` with ${itemText}`
    }

else if (itemText === " cervix exam consistent with cancer")
    {
    itemText = " findings on cervical examination consisent with cancer"
    if (element["description"] !== "")
        {
        itemText += " described as"
        }
    }

    
else if (element["symptom"] === "Vulval lump, ulceration or bleeding")
{ 
    if (element["Area_involved"] !== "")
    {
    if (["perineum", "labia majora", "labia minora", "vaginal introitus", "vagina "].some((item)=>{return itemText.includes(item)}))
        {
        itemText = ` involving the ${itemText}`
        }
    }
    if (itemText === " vulval lump, ulceration or bleeding")
        {
        itemText = " vulval"
        if (element["Problem"] === "")
            {
            itemText += " lump, ulcer or bleeding"
            }      
        } 
    }

else if (element["symptom"] === "Vaginal Mass")
    {
    if (element["Area_involved"] !== "")
    {
    if (["perineum", "labia majora", "labia minora", "vaginal introitus", "vagina "].some((item)=>{return itemText.includes(item)}))
        {
        itemText = ` involving the ${itemText}`
        }
    }
    if (itemText === " vaginal mass")
    {
        itemText = " vaginal"
        if (element["Problem"] === "")
            {
            itemText += " mass"
            }     
    }
}
    
    



    

    

    



    



return itemText
}

export default itemTextTweaker
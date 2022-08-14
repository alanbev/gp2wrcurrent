const arrayParser=(item)=>{
    let lengthArray=item.length
    let remainingItems= lengthArray
    let parsedArrayString=""

    for (let text of item)
        {
        parsedArrayString += text
        console.log("entry",text )
        remainingItems --  
        if (remainingItems > 1)
            {
            parsedArrayString += ", " 
            }
        else if (remainingItems === 1)
            {
            parsedArrayString += " & "
            }
        else {parsedArrayString += " "}
        return parsedArrayString
        }
}

export default arrayParser
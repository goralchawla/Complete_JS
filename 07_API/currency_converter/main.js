const populate=async function(value,currency){
    let myStr=""
    url = "https://api.currencyapi.com/v3/latest?apikey=cur_live_oED7wNwWizwi5Aj49GdZNcqhFpF1EgHCwrTrre3B&base_currency=" + currency
    let response = await fetch(url)
    let rJSON=await response.json()
    document.querySelector(".output").style.display="block"
    for(let key of Object.keys(rJSON["data"])){
        myStr += 
       ` <tr>
            <td>${key}</td>
            <td>${rJSON["data"][key]["code"]}</td>
            <td>${Math.round(rJSON["data"][key]["value"]*value)}</td>
        </tr>`
    }
    const tableBody=document.querySelector("tbody");
    tableBody.innerHTML=myStr;
}
const btn=document.querySelector(".btn");
btn.addEventListener('click',(e)=>{
    e.preventDefault()
    const value=parseInt(document.querySelector("input[name='quantity']").value);
    const currency=document.querySelector("select[name='currency']").value;
    populate(value,currency)
})


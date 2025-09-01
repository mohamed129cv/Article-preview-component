
// set Date  
let date = document.getElementById('date')
let months=["Jan", "Feb", "Mar", "Apr", "May", "Jun","Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
let dateNow= new Date()
date.innerText=`${dateNow.getDate()} ${months[dateNow.getMonth()]} ${dateNow.getFullYear()} `

// card actvie 

let shareIcon= document.getElementById('share-icon')
let shareLinks=document.getElementById('share-links')
let myDetails = document.getElementById('details')


shareIcon.addEventListener('click' , ()=>{
    shareLinks.classList.toggle('active')
    myDetails.classList.toggle('active')
})
shareIcon.addEventListener('mouseenter' , ()=>{
    shareLinks.classList.toggle('active')
    myDetails.classList.toggle('active')
})

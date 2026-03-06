const cards = document.querySelectorAll(".card")
const filterBtns = document.querySelectorAll(".filters button")
const search = document.getElementById("search")

const lightbox = document.getElementById("lightbox")
const lightboxImg = document.getElementById("lightbox-img")
const close = document.getElementById("close")



/* LIGHTBOX */

cards.forEach(card=>{

card.addEventListener("click",()=>{

const img = card.querySelector("img").src

lightbox.style.display="flex"

lightboxImg.src = img

})

})


close.onclick = ()=>{

lightbox.style.display="none"

}



/* FILTER */

filterBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

document.querySelector(".active").classList.remove("active")

btn.classList.add("active")

const filter = btn.dataset.filter

cards.forEach(card=>{

if(filter==="all" || card.classList.contains(filter)){

card.style.display="block"

}else{

card.style.display="none"

}

})

})

})



/* SEARCH */

search.addEventListener("keyup",()=>{

const value = search.value.toLowerCase()

cards.forEach(card=>{

if(card.className.includes(value)){

card.style.display="block"

}else{

card.style.display="none"

}

})

})
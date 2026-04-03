
let slides=[
'https://picsum.photos/1200/700?image=1003',
'https://picsum.photos/1200/700?image=1011',
'https://picsum.photos/1200/700?image=984'
]

let i=0
let slide=document.getElementById("slide")

setInterval(()=>{
slide.style.opacity=0
setTimeout(()=>{
i=(i+1)%slides.length
slide.src=slides[i]
slide.style.opacity=1
},800)
},5000)

function loadPortfolio(){
let grid=document.getElementById("portfolioGrid")
let list=JSON.parse(localStorage.getItem("portfolio")||"[]")
list.forEach(url=>{
let img=document.createElement("img")
img.src=url
grid.appendChild(img)
})
}

loadPortfolio()

const db=firebase.firestore()
const storage=firebase.storage()

function upload(){

let name=document.getElementById("name").value
let price=document.getElementById("price").value
let file=document.getElementById("image").files[0]

let ref=storage.ref("products/"+file.name)

ref.put(file).then(()=>{

ref.getDownloadURL().then(url=>{

db.collection("products").add({

name,
price,
image:url

})

alert("Product Added")

})

})

}

function loadOrders(){

db.collection("orders").onSnapshot(snap=>{

let html=""

snap.forEach(doc=>{

let o=doc.data()

html+=`
<div class="order">
${o.name} - ${o.phone}
<br>
${o.address}
</div>
`

})

document.getElementById("orders").innerHTML=html

})

}

loadOrders()
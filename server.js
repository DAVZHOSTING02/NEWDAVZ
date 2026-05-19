const express = require('express')
const fs = require('fs')
const path = require('path')

const app = express()

app.use(express.json())
app.use(express.static('public'))

/* FILE */

const ordersFile = './orders.json'
const stockFile = './stock.json'
const statusFile =
'server-status.json'

/* AUTO CREATE */

if(!fs.existsSync(ordersFile)){

fs.writeFileSync(
ordersFile,
'[]'
)

}

if(!fs.existsSync(stockFile)){

fs.writeFileSync(

stockFile,

JSON.stringify({

stok1:0,
stok2:0,
stok3:0

})

)

}

if(!fs.existsSync(statusFile)){

fs.writeFileSync(

statusFile,

JSON.stringify({

status:'on'

})

)

}

/* RANDOM CODE */

function randomCode(){

const chars =
'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

let result=''

for(let i=0;i<5;i++){

result += chars.charAt(
Math.floor(
Math.random()*chars.length
)
)

}

return result

}

/* DATE */

function getDate(){

const now = new Date()

return now.toLocaleDateString(
'id-ID'
)

}

/* TIME */

function getTime(){

const now = new Date()

return now.toLocaleTimeString(
'id-ID'
)

}

/* HOME */

app.get('/',(req,res)=>{

res.sendFile(
path.join(
__dirname,
'public',
'login.html'
)
)

})

/* GET ORDERS */

app.get('/orders',(req,res)=>{

const data = JSON.parse(
fs.readFileSync(ordersFile)
)

res.json(data)

})

/* CREATE ORDER */

app.post('/order',(req,res)=>{

const serverData = JSON.parse(
fs.readFileSync(statusFile)
)

if(serverData.status==='off'){

return res.json({
msg:'server_off'
})

}

let data = JSON.parse(
fs.readFileSync(ordersFile)
)

if(!Array.isArray(data)){

data=[]

}

const {

buyer,
layanan,
harga,
gmail

} = req.body

/* STOCK PANEL */

if(layanan.includes('MAX 1')){

const stock = JSON.parse(
fs.readFileSync(stockFile)
)

if(stock.stok1 <= 0){

return res.json({
msg:'out'
})

}

stock.stok1 -= 1

fs.writeFileSync(
stockFile,
JSON.stringify(stock)
)

}

if(layanan.includes('MAX 2')){

const stock = JSON.parse(
fs.readFileSync(stockFile)
)

if(stock.stok2 <= 0){

return res.json({
msg:'out'
})

}

stock.stok2 -= 1

fs.writeFileSync(
stockFile,
JSON.stringify(stock)
)

}

if(layanan.includes('MAX 3')){

const stock = JSON.parse(
fs.readFileSync(stockFile)
)

if(stock.stok3 <= 0){

return res.json({
msg:'out'
})

}

stock.stok3 -= 1

fs.writeFileSync(
stockFile,
JSON.stringify(stock)
)

}

/* ORDER */

const order = {

buyer,

gmail: gmail || '-',

layanan,

harga,

date:getDate(),

time:getTime(),

status:'pending',

code:randomCode(),

number:data.length + 1

}

data.push(order)

fs.writeFileSync(
ordersFile,
JSON.stringify(data,null,2)
)

res.json({
msg:'success'
})

})

/* UPDATE STATUS */

app.post('/update-status',(req,res)=>{

const {

code,
status

} = req.body

let data = JSON.parse(
fs.readFileSync(ordersFile)
)

data = data.map(x=>{

if(x.code===code){

x.status=status

}

return x

})

fs.writeFileSync(
ordersFile,
JSON.stringify(data,null,2)
)

res.json({
msg:'success'
})

})

/* CHECK CODE */

app.post('/check-code',(req,res)=>{

const { code } = req.body

const data = JSON.parse(
fs.readFileSync(ordersFile)
)

const find = data.find(
x=>x.code===code
)

if(!find){

return res.json({
msg:'not_found'
})

}

res.json(find)

})

/* STOCK */

app.post('/add-stock',(req,res)=>{

const {

stok1,
stok2,
stok3

} = req.body

let stock = JSON.parse(
fs.readFileSync(stockFile)
)

stock.stok1 += Number(stok1 || 0)

stock.stok2 += Number(stok2 || 0)

stock.stok3 += Number(stok3 || 0)

fs.writeFileSync(
stockFile,
JSON.stringify(stock,null,2)
)

res.json({
msg:'success'
})

})

/* GET STOCK */

app.get('/stock',(req,res)=>{

try{

const stock =
JSON.parse(

fs.readFileSync(
stockFile,
'utf8'
)

)

res.json(stock)

}catch(err){

res.json({

stok1:0,
stok2:0,
stok3:0

})

}

})




/* BUAT FILE OTOMATIS */

if(!fs.existsSync(statusFile)){

fs.writeFileSync(

statusFile,

JSON.stringify({

status:'on'

})

)

}

/* GET STATUS */

app.get('/server-status',(req,res)=>{

try{

const raw =
fs.readFileSync(
statusFile,
'utf8'
)

const data =
JSON.parse(raw)

res.json(data)

}catch(err){

res.json({

status:'off'

})

}

})

/* UPDATE STATUS */

app.post('/server-status',(req,res)=>{

try{

const { status } =
req.body

fs.writeFileSync(

statusFile,

JSON.stringify({

status

},null,2)

)

res.json({

success:true,
status

})

}catch(err){

res.json({

success:false

})

}

})

/* START */

const PORT = 3000

app.listen(PORT,()=>{

console.log(
'SERVER RUNNING PORT '+PORT
)

})

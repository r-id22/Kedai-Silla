const WA_ADMIN="6285823622184";
const produk=[
["Martabak Manis Premium",10000,"makanan","IMG_a08661a6-b855-4825-8a31-e44e10b17de5.jpg"],
["Martabak Manis Original",5000,"makanan","IMG_152a5415-0ef7-4e91-8ce4-92cbd01c7d8d.jpg"],
["Sosis Bakar Besar",5000,"makanan","IMG-20261219-WA0022.jpg"],
["Sosis Bakar Sedang",3000,"makanan","IMG_8427ad1e-214c-4f6d-b981-289a0f1c3282.jpg"],
["Sosis Bakar Kecil",2000,"makanan","IMG_aa634dda-d12b-4c9d-b2a5-c4259ced4e23.jpg"],
["Cireng Bakar",1000,"makanan","IMG_de2f98c6-9d49-4352-802a-0f025db4ef07.webp"],
["Pentol Bakar",2000,"makanan","IMG_6b7e0d67-3437-40c3-9a4f-4a61c69efded.jpg"],
["Pop Ice Topping Premium",8000,"minuman","IMG_3dffb3bb-c42a-4f6c-af10-27e544b1e446.jpg"],
["Pop Ice Topping Original",5000,"minuman","IMG_b3b098f9-2f94-4f70-9250-dc7fcc7a5c3c.jpg"],
["Pop Ice Tanpa Topping",3000,"minuman","IMG_93770f99-403d-4f28-8681-3c0686f4bbfd.jpg"],
["Kopi Es Topping Premium",10000,"minuman","IMG_724cf8e2-d0a2-4f4c-85a4-dedf5d44bddb.jpg"],
["Kopi Es Topping Original",5000,"minuman","IMG_5f9d0791-26e2-4f78-9897-0aba08b1b759.jpg"],
["Es Cekek",1000,"minuman","IMG_46d11320-efe5-4a78-af06-a264c47a460e.jpg"]
];
let hargaPilih=0;
let pakaiTopping=false;
const rp=n=>"Rp"+n.toLocaleString("id-ID");
produk.forEach(p=>{
document.getElementById(p[2]).innerHTML+=`<div class="card"><img src="${p[3]}" alt="${p[0]}"><div><b>${p[0]}</b><p class="harga">${rp(p[1])}</p><button class="pesan" onclick="pilih('${p[0]}',${p[1]})">Pesan</button></div></div>`;
});
function tampil(id,btn){
["makanan","minuman","kontak"].forEach(x=>document.getElementById(x).classList.add("sembunyi"));
document.getElementById(id).classList.remove("sembunyi");
document.querySelectorAll("nav button").forEach(b=>b.classList.remove("aktif"));
btn.classList.add("aktif");
}
function pilih(menu,harga){
hargaPilih=harga;
document.getElementById("menu").value=menu;
document.getElementById("harga").value=rp(harga);
pakaiTopping=(menu.includes("Pop Ice Topping")||menu.includes("Kopi Es Topping"));
document.getElementById("toppingBox").classList.toggle("sembunyi",!pakaiTopping);
document.getElementById("formBox").classList.remove("sembunyi");
hitung();
document.getElementById("formBox").scrollIntoView({behavior:"smooth"});
}
function hitung(){
let total=hargaPilih*document.getElementById("jumlah").value+ +document.getElementById("ongkir").value;
document.getElementById("total").innerText=rp(total);
return total;
}
function kirim(){
let nama=document.getElementById("nama").value;
let nowa=document.getElementById("nowa").value;
let alamat=document.getElementById("alamat").value;
if(!nama||!nowa||!alamat){alert("Lengkapi nama lengkap, nomor WA, dan alamat dulu");return;}
let ongkir=document.getElementById("ongkir");
let teksTopping=pakaiTopping?"Topping: "+document.getElementById("topping").value+"\n":"";
let teks=encodeURIComponent(
"Halo Admin KEDAI SILLA, saya mau pesan:\n\n"+
"Nama Produk: "+document.getElementById("menu").value+"\n"+
teksTopping+
"Harga: "+rp(hargaPilih)+"\n"+
"Jumlah: "+document.getElementById("jumlah").value+"\n"+
"Ongkir: "+ongkir.options[ongkir.selectedIndex].text+"\n"+
"Total Bayar: "+rp(hitung())+"\n"+
"Pembayaran: "+document.getElementById("bayar").value+"\n\n"+
"Nama Lengkap: "+nama+"\n"+
"Nomor WA: "+nowa+"\n"+
"Alamat: "+alamat);
window.open("https://wa.me/"+WA_ADMIN+"?text="+teks,"_blank");
}

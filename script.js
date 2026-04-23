let dataPelanggan=[];

function simpanData(e){
e.preventDefault();

let nama=document.getElementById("nama").value;
let email=document.getElementById("email").value;
let minat=document.getElementById("minat").value;

let pelanggan={
nama:nama,
email:email,
minat:minat
};

dataPelanggan.push(pelanggan);

alert("Data berhasil disimpan");

document.getElementById("hasil").innerHTML=
`
<h3>Data Input</h3>
Nama : ${nama}<br>
Email : ${email}<br>
Minat : ${minat}
`;
}

function gantiGambar(){

document.getElementById("gambarProduk").src=
"https://images.unsplash.com/photo-1544126592-807ade215a0b";

alert("Gambar berhasil diganti");
}

function playAudio(){
document.getElementById("musik").play();
}

function stopAudio(){
document.getElementById("musik").pause();
}
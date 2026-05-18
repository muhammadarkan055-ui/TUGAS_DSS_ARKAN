function scrollKriteria(){

document
.getElementById(
"kriteria"
)
.scrollIntoView({

behavior:"smooth"

});

}



function proses(){


let jarak=
parseInt(
document
.getElementById(
"jarak"
).value
);


let biaya=
parseInt(
document
.getElementById(
"biaya"
).value
);


let transport=
parseInt(
document
.getElementById(
"transport"
).value
);



let total=
jarak+
biaya+
transport;



let nama="";
let deskripsi="";
let fasilitas="";
let gambar="";



if(total>=14){

nama=
"Rumah Adat Sungai Bering";


deskripsi=
"Rumah Adat Sungai Bering merupakan wisata budaya tradisional dengan suasana alam indah dan cocok untuk keluarga.";


fasilitas=
"Parkir • Mushola • Toilet • Tempat Makan";


gambar=
"images/wisata1.png";

}



else if(total>=11){

nama=
"Alek Bakajang";


deskripsi=
"Alek Bakajang adalah wisata alam dengan udara sejuk, pemandangan hijau, serta area santai keluarga.";


fasilitas=
"Spot Foto • Area Istirahat • Parkir";


gambar=
"images/wisata2.png";

}



else{


nama=
"Lembah Harau";


deskripsi=
"Lembah Harau terkenal dengan panorama tebing tinggi serta lokasi favorit wisatawan.";


fasilitas=
"Camping • Penginapan • Toilet";


gambar=
"images/wisata3.png";

}



document
.getElementById(
"hasilBox"
)
.style.display=
"block";



document
.getElementById(
"hasilGambar"
)
.src=
gambar;



document
.getElementById(
"hasilNama"
)
.innerText=
nama;



document
.getElementById(
"hasilDeskripsi"
)
.innerText=
deskripsi;



document
.getElementById(
"hasilFasilitas"
)
.innerText=
fasilitas;


}


let urunler = JSON.parse(localStorage.getItem("urunler")) || [];
let sepet = JSON.parse(localStorage.getItem("sepet")) || [];

function urunEkle() {
  const ad = document.getElementById("urunAdi").value;
  const fiyat = parseFloat(document.getElementById("urunFiyat").value);
  const tur = document.getElementById("urunTur").value;
  const kdv = parseFloat(document.getElementById("urunKdv").value);
  
  urunler.push({ ad, fiyat, tur, kdv });
  localStorage.setItem("urunler", JSON.stringify(urunler)); 
  
  urunGuncelle();
}

function urunGuncelle() {
  const tablo = document.getElementById("urunTablosu");
  tablo.innerHTML = `<tr><th>Ad</th><th>Fiyat</th><th>Tür</th><th>KDV</th><th>Sepete Ekle</th><th>Sil</th></tr>`;
  for (let i = 0; i < urunler.length; i++) {
    let u = urunler[i];
    tablo.innerHTML += `
      <tr>
        <td>${u.ad}</td>
        <td>${u.fiyat} TL</td>
        <td>${u.tur}</td>
        <td>${(u.kdv * 100).toFixed(0)}%</td>
        <td><button onclick="sepeteEkle(${i})">Ekle</button></td>
        <td><button onclick="urunSil(${i})">Sil</button></td>
      </tr>`;
  }
}

function sepeteEkle(i) {
  const urun = urunler[i];
  let mevcut = sepet.find(u => u.ad === urun.ad);

  if (mevcut) {
    mevcut.miktar += 1;
  } else {
    sepet.push({ ...urun, miktar: 1 });
  }

  localStorage.setItem("sepet", JSON.stringify(sepet)); 
  sepetGuncelle();
}

function sepettenSil(ad) {
  sepet = sepet.filter(u => u.ad !== ad);
  localStorage.setItem("sepet", JSON.stringify(sepet)); 
  sepetGuncelle();
}

function urunSil(i) {
  urunler.splice(i,1);
  localStorage.setItem("urunler", JSON.stringify(urunler)); 
  urunGuncelle();
}


function sepetGuncelle() {
  const tablo = document.getElementById("sepetTablosu");
  tablo.innerHTML = `<tr><th>Ad</th><th>Fiyat</th><th>Miktar</th><th>KDV</th><th>Tür</th><th>Sil</th></tr>`;

  let araToplam = 0;
  let kdvToplam = 0;
  let elektronikToplam = 0;
  let xkdv = 0;

  for (let u of sepet) {
    const ara = u.fiyat * u.miktar;
    const kdv = u.fiyat * u.miktar * u.kdv;

    araToplam += ara;
    kdvToplam += kdv;

    if (u.tur === "elektronik") elektronikToplam += ara;
    if (u.kdv === 0.01) xkdv += ara;

    tablo.innerHTML += `
      <tr>
        <td>${u.ad}</td>
        <td>${u.fiyat.toFixed(2)} TL</td>
        <td>${u.miktar}</td>
        <td>${(u.kdv * 100).toFixed(0)}%</td>
        <td>${u.tur}</td>
        <td><button onclick="sepettenSil('${u.ad}')">Sil</button></td>
      </tr>`;
  }

  let toplam = araToplam + kdvToplam;
  if (elektronikToplam > 2500) toplam -= 1000;
  if (xkdv > 1000) toplam -= 200;

  document.getElementById("araToplam").innerText = `Ara Toplam: ${araToplam.toFixed(2)} TL`;
  document.getElementById("kdvToplam").innerText = `KDV Toplam: ${kdvToplam.toFixed(2)} TL`;
  document.getElementById("toplam").innerText = `Toplam: ${toplam.toFixed(2)} TL`;

  localStorage.setItem("sepet", JSON.stringify(sepet)); 
}

function kampanyaKdvUygula() {
  const oran = parseFloat(document.getElementById("kampanyaKdv").value);
  const indirim = parseFloat(document.getElementById("kdvIndirim").value);

  for (let u of sepet) {
    if (u.kdv === oran) {
      u.fiyat *= (1 - indirim / 100);
    }
  }

  localStorage.setItem("sepet", JSON.stringify(sepet)); 
  sepetGuncelle();
}

function kampanyaTurUygula() {
  const tur = document.getElementById("kampanyaTur").value;
  const indirim = parseFloat(document.getElementById("turIndirim").value);

  for (let u of sepet) {
    if (u.tur === tur) {
      u.fiyat *= (1 - indirim / 100);
    }
  }

  localStorage.setItem("sepet", JSON.stringify(sepet)); 
  sepetGuncelle();
}


window.onload = function() {
  urunGuncelle();
  sepetGuncelle();
};

const dolarHesapla = (tl, kur) => tl / kur;

document.getElementById("btn-1").addEventListener("click", () => {
  const tl = parseFloat(document.getElementById("s1-tl").value);
  const kur = parseFloat(document.getElementById("s1-kur").value);

  if (isNaN(tl) || isNaN(kur) || kur <= 0) {
    document.getElementById("sonuc-1").innerHTML = "Geçerli değer girin.";
    return;
  }
  const sonuc = dolarHesapla(tl, kur);
  document.getElementById("sonuc-1").innerHTML =
    `Para: ${tl} TL<br>Dolar kuru: ${kur} TL<br>Sonuç: ${Number(sonuc.toFixed(2))} Dolar`;
});

const kdvliFiyatHesapla = (fiyat, kdvOrani) => fiyat + (fiyat * kdvOrani) / 100;

document.getElementById("btn-2").addEventListener("click", () => {
  const fiyat = parseFloat(document.getElementById("s2-fiyat").value);
  const kdv = parseFloat(document.getElementById("s2-kdv").value);

  if (isNaN(fiyat) || isNaN(kdv)) {
    document.getElementById("sonuc-2").innerHTML = "Geçerli değer girin.";
    return;
  }

  const toplam = kdvliFiyatHesapla(fiyat, kdv);
  document.getElementById("sonuc-2").innerHTML =
    `Ürün fiyatı: ${fiyat} TL<br>KDV oranı: %${kdv}<br>KDV dahil fiyat: ${Number(toplam.toFixed(2))} TL`;
});
const indirimHesapla = (fiyat, oran) => {
  const indirimMiktari = (fiyat * oran) / 100;
  const odenecekTutar = fiyat - indirimMiktari;
  return { indirimMiktari, odenecekTutar };
};
document.getElementById("btn-3").addEventListener("click", () => {
  const fiyat = parseFloat(document.getElementById("s3-fiyat").value);
  const oran = parseFloat(document.getElementById("s3-oran").value);

  if (isNaN(fiyat) || isNaN(oran)) {
    document.getElementById("sonuc-3").innerHTML = "Geçerli değer girin.";
    return;
  }
  const res = indirimHesapla(fiyat, oran);
  document.getElementById("sonuc-3").innerHTML =
    `Ürün fiyatı: ${fiyat} TL<br>İndirim oranı: %${oran}<br>İndirim miktarı: ${Number(res.indirimMiktari.toFixed(2))} TL<br>Ödenecek tutar: ${Number(res.odenecekTutar.toFixed(2))} TL`;
});

// 4. Yakıt Maliyeti Hesaplama
const yakitMaliyetiHesapla = (mesafe, tuketim, litreFiyati) => {
  const yakitIhtiyaci = (mesafe / 100) * tuketim;
  const toplamMaliyet = yakitIhtiyaci * litreFiyati;
  return { yakitIhtiyaci, toplamMaliyet };
};
document.getElementById("btn-4").addEventListener("click", () => {
  const mesafe = parseFloat(document.getElementById("s4-mesafe").value);
  const tuketim = parseFloat(document.getElementById("s4-tuketim").value);
  const fiyat = parseFloat(document.getElementById("s4-fiyat").value);

  if (isNaN(mesafe) || isNaN(tuketim) || isNaN(fiyat)) {
    document.getElementById("sonuc-4").innerHTML = "Geçerli değer girin.";
    return;
  }
  const res = yakitMaliyetiHesapla(mesafe, tuketim, fiyat);
  document.getElementById("sonuc-4").innerHTML =
    `Mesafe: ${mesafe} km<br>Tüketim: ${tuketim} litre / 100 km<br>Yakıt fiyatı: ${fiyat} TL<br>Yakıt ihtiyacı: ${Number(res.yakitIhtiyaci.toFixed(2))} litre<br>Toplam maliyet: ${Number(res.toplamMaliyet.toFixed(2))} TL`;
});

const faturaHesapla = (kwh, birimFiyat) => kwh * birimFiyat;

document.getElementById("btn-5").addEventListener("click", () => {
  const kwh = parseFloat(document.getElementById("s5-kwh").value);
  const birim = parseFloat(document.getElementById("s5-birim").value);

  if (isNaN(kwh) || isNaN(birim)) {
    document.getElementById("sonuc-5").innerHTML = "Geçerli değer girin.";
    return;
  }
  const tutar = faturaHesapla(kwh, birim);
  const mesaj = kwh > 250 ? "Yüksek elektrik tüketimi!" : "Elektrik tüketiminiz normal.";
  document.getElementById("sonuc-5").innerHTML =
    `Tüketim: ${kwh} kWh<br>Toplam elektrik ücreti: ${Number(tutar.toFixed(2))} TL<br>${mesaj}`;
});

const kargoHesapla = (sepet) => {
  if (sepet >= 1000) return 0;
  if (sepet >= 500) return 50;
  return 100;
};
document.getElementById("btn-6").addEventListener("click", () => {
  const sepet = parseFloat(document.getElementById("s6-sepet").value);

  if (isNaN(sepet) || sepet < 0) {
    document.getElementById("sonuc-6").innerHTML = "Geçerli sepet tutarı girin.";
    return;
  }
  const kargo = kargoHesapla(sepet);
  const toplam = sepet + kargo;
  document.getElementById("sonuc-6").innerHTML =
    `Sepet tutarı: ${sepet} TL<br>Kargo ücreti: ${kargo} TL<br>Kargo dahil toplam tutar: ${Number(toplam.toFixed(2))} TL`;
});
const otoparkUcretiHesapla = (saat) => {
  if (saat <= 2) return 50;
  if (saat <= 5) return 100;
  if (saat <= 10) return 150;
  return 200;
};

document.getElementById("btn-7").addEventListener("click", () => {
  const saat = parseFloat(document.getElementById("s7-saat").value);

  if (isNaN(saat) || saat < 0) {
    document.getElementById("sonuc-7").innerHTML = "Geçerli saat girin.";
    return;
  }

  const ucret = otoparkUcretiHesapla(saat);
  document.getElementById("sonuc-7").innerHTML =
    `Kalınan süre: ${saat} saat<br>Ödenecek tutar: ${ucret} TL`;
});

const kalanInternetHesapla = (paket, kullanilan) => paket - kullanilan;

const internetDurumHesapla = (paket, kullanilan) => {
  const oran = (kullanilan / paket) * 100;
  if (oran < 80) return "İnternet kullanımınız normal.";
  if (oran < 100) return "Paketiniz bitmek üzere.";
  return "İnternet paketiniz tükendi.";
};

document.getElementById("btn-8").addEventListener("click", () => {
  const paket = parseFloat(document.getElementById("s8-paket").value);
  const kullanilan = parseFloat(document.getElementById("s8-kullanilan").value);

  if (isNaN(paket) || isNaN(kullanilan) || paket <= 0 || kullanilan < 0) {
    document.getElementById("sonuc-8").innerHTML = "Geçerli değer girin.";
    return;
  }

  const kalan = kalanInternetHesapla(paket, kullanilan);
  const durum = internetDurumHesapla(paket, kullanilan);
  document.getElementById("sonuc-8").innerHTML =
    `Kalan internet: ${Number(kalan.toFixed(2))} GB<br>Durum: ${durum}`;
});

const taksiUcretiHesapla = (km) => {
  const ucret = 40 + km * 25;
  return ucret < 120 ? 120 : ucret;
};

document.getElementById("btn-9").addEventListener("click", () => {
  const km = parseFloat(document.getElementById("s9-km").value);

  if (isNaN(km) || km < 0) {
    document.getElementById("sonuc-9").innerHTML = "Geçerli mesafe girin.";
    return;
  }

  const ucret = taksiUcretiHesapla(km);
  document.getElementById("sonuc-9").innerHTML =
    `Gidilen mesafe: ${km} km<br>Hesaplanan Ücret: ${Number(ucret.toFixed(2))} TL`;
});

const bahsisHesapla = (hesap, oran) => (hesap * oran) / 100;
const toplamHesapla = (hesap, bahsis) => hesap + bahsis;
const kisiBasiHesapla = (toplam, kisi) => toplam / kisi;

document.getElementById("btn-10").addEventListener("click", () => {
  const hesap = parseFloat(document.getElementById("s10-hesap").value);
  const bahsisOran = parseFloat(document.getElementById("s10-bahsis").value);
  const kisi = parseFloat(document.getElementById("s10-kisi").value);

  if (isNaN(kisi) || kisi <= 0) {
    document.getElementById("sonuc-10").innerHTML = "Hata: Kişi sayısı 0 veya negatif olamaz!";
    return;
  }

  if (isNaN(hesap) || isNaN(bahsisOran)) {
    document.getElementById("sonuc-10").innerHTML = "Geçerli değer girin.";
    return;
  }

  const bahsisTutari = bahsisHesapla(hesap, bahsisOran);
  const toplamTutar = toplamHesapla(hesap, bahsisTutari);
  const kisiBasi = kisiBasiHesapla(toplamTutar, kisi);

  document.getElementById("sonuc-10").innerHTML =
    `Hesap: ${hesap} TL<br>Bahşiş: %${bahsisOran}<br>Kişi sayısı: ${kisi}<br>Bahşiş tutarı: ${Number(bahsisTutari.toFixed(2))} TL<br>Toplam hesap: ${Number(toplamTutar.toFixed(2))} TL<br>Kişi başına: ${Number(kisiBasi.toFixed(2))} TL`;
});
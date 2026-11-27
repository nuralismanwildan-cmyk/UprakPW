const menuBtn = document.getElementById("menuBtn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("active");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
  });
});

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".subject-card");
const emptyMessage = document.getElementById("emptyMessage");

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.toLowerCase();
  let found = 0;

  cards.forEach(card => {
    const text = card.dataset.search.toLowerCase() +
      card.innerText.toLowerCase();

    const match = text.includes(keyword);
    card.style.display = match ? "block" : "none";

    if (match) found++;
  });

  emptyMessage.hidden = found !== 0;
});

const materials = {
  plh: `
    <div class="material-content">
      <span class="subject-label">PENGANTAR LINGKUNGAN HIDUP</span>
      <h2>Pengertian Lingkungan Hidup</h2>
      <p>Lingkungan hidup adalah segala sesuatu yang berada di sekitar manusia dan makhluk hidup, meliputi benda hidup maupun benda tidak hidup yang saling memengaruhi.</p>

      <h3>Penerapan dalam Kehidupan Sehari-hari</h3>
      <p>1. Menghilangkan Gengsi Selama Pekerjaan Itu HalalBanyak orang kerap merasa malu atau gengsi melakoni pekerjaan tertentu karena takut dipandang sebelah mata oleh orang lain. Serma Priyo membuktikan bahwa sebagai seorang abdi negara, ia tidak malu mencari tambahan rezeki dengan cara memulung asalkan halal. Ini mengajarkan kita untuk tidak memilih-milih pekerjaan yang jujur.   .</p>
      
      <p>2. Etos Kerja dan Tanggung Jawab yang Tinggi
Sepulang dari tugas kedinasan resminya, beliau tidak lantas menghabiskan waktu untuk bermalas-malasan, melainkan tetap produktif mencari nafkah tambahan. Sikap ini menunjukkan bentuk tanggung jawab yang besar sebagai kepala keluarga untuk memastikan kebutuhan keluarganya tercukupi dengan baik..</p>
      <p>3. Kejujuran dan Integritas
Prinsip utama yang dipegang beliau adalah kehati-hatian dalam menjaga rezeki tetap bersih dan jauh dari hal-hal yang tidak baik. Nilai ini mengingatkan kita untuk selalu mengutamakan kejujuran dan integritas dalam setiap aspek kehidupan, sekecil apapun bentuk usahanya..</p>
      <p>4.Sederhana dan Rendah Hati
Jabatan atau status sosial yang dimiliki seseorang tidak lantas membuatnya tinggi hati. Kesediaan beliau untuk melakoni pekerjaan di sektor informal menunjukkan kerendahan hati yang patut diacungi jempol dan ditiru dalam berinteraksi sosial sehari-hari..</p>

      <h3>Kesimpulan</h3>
      <p>Kisah Serma Priyo Widodo mengajarkan kita bahwa **kerja keras, kejujuran, dan kerendahan hati** jauh lebih berharga daripada sekadar gengsi atau status sosial. Selama pekerjaan itu halal dan baik, kita harus menjalaninya dengan penuh tanggung jawab dan rasa syukur demi keluarga maupun masa depan..</p>
    </div>
  `,

  indonesia: `
    <div class="material-content">
      <span class="subject-label">BAHASA INDONESIA</span>
      <h2>Perjuangan Hidup Serma Priyo Widodo</h2>
      <img src="https://www.kilasriau.com/assets/berita/original/80335881607-screenshot_20181202_143506.png" alt="Ilustrasi Serma Priyo Widodo">

      <p>Serma Priyo Widodo adalah sosok prajurit TNI Angkatan Darat yang bertugas di wilayah Palembang. Namanya sempat viral di berbagai media karena memiliki kisah hidup yang luar biasa dan menginspirasi banyak orang. Di balik seragam loreng yang menunjukkan ketegasan seorang aparat negara, ia menyimpan sisi kerendahan hati yang mendalam serta semangat kerja keras yang patut diacungi jempol..</p>

      <p>Di saat banyak orang mungkin merasa gengsi atau malu untuk melakoni pekerjaan kasar demi menambah penghasilan, Serma Priyo sama sekali tidak memedulikannya. Selepas menjalankan tugas kedinasan militernya sebagai abdi negara, ia rutin mengganti pakaian dinasnya dengan pakaian santai, lalu turun langsung berkeliling untuk mencari dan mengumpulkan barang bekas seperti botol plastik, kardus, serta kaleng..</p>

      <p>Prinsip hidup yang dipegang teguh oleh Serma Priyo sangatlah mulia dan layak diteladani. Ia kerap mengungkapkan bahwa dirinya tidak pernah takut jatuh miskin, tetapi ia jauh lebih takut jika harus memberi keluarganya makan dari uang yang tidak halal. Baginya, kehormatan seorang suami sekaligus kepala rumah tangga diukur dari keringat halal yang ia kucurkan demi menafkahi orang-orang terkasihnya.tentu saja perjalanan hidupnya tidak selalu berjalan mulus tanpa hambatan.</p>

      <p>Serma Priyo sering kali harus menghadapi berbagai cibiran, pandangan sebelah mata, atau gurauan sinis dari lingkungan sekitar maupun rekan-rekannya.
 Namun, mental baja yang ia miliki sebagai seorang prajurit membuatnya tetap teguh, fokus, dan tidak goyah dalam menjalani usaha kecilnya tersebut dengan penuh rasa percaya diri.</p>

      <p>Ketekunan dan kejujuran yang ia tunjukkan akhirnya membuahkan hasil yang manis. Usaha barang bekas yang dijalaninya dengan telaten tidak hanya membantu perekonomian keluarganya secara mandiri, tetapi juga membuktikan bahwa martabat seseorang tidak ditentukan oleh jenis pekerjaannya, melainkan oleh kehalalan cara ia mencari rezeki. Kisah hidup Serma Priyo Widodo pun abadi sebagai teladan nyata tentang arti integritas dan rasa syukur yang sejati..</p>

      <h3>Daftar Pustaka</h3>
      <p>TribunNews (2016). Serma Priyo Widodo Tak Malu Jalani Pekerjaan Sampingan Sebagai Pemulung Meski Seorang Anggota TNI.</p>
      <p><a href="https://sumsel.tribunnews.com/2016/06/03/serma-priyo-widodo-tak-malu-jalani-pekerjaan-sampingan-sebagai-pemulung-meski-seorang-anggota-tni" target="_blank">Baca sumber TribunNews</a></p>
      <p><a href="https://yoursay.suara.com/news/2022/04/20/145703/salut-takut-makan-pakai-uang-haram-anggota-tni-ini-nyambi-jadi-pemulung" target="_blank">Baca sumber Suara</a></p>
      <p><a href="https://www.pewartanusantara.com/berita/tak-gengsi-yang-penting-halal-anggota-tni-ini-pilih-jadi-pemulung-demi-nafkahi-keluarga/" target="_blank">Baca sumber Pewarta Nusantara</a></p>
    </div>
  `,

  pai: `
    <div class="material-content">
      <span class="subject-label">PENDIDIKAN AGAMA ISLAM</span>
      <h2>Dalil Menjaga Lingkungan dalam Islam</h2>

      <h3>1. QS. Al-A'raf Ayat 56</h3>
      <p dir="rtl" style="font-size:25px;color:#17243b">وَلَا تُفْسِدُوا فِي الْأَرْضِ بَعْدَ إِصْلَاحِهَا</p>
      <p>Artinya: Dan janganlah kamu berbuat kerusakan di bumi setelah (diciptakan) dengan baik.</p>
      <p><b>Makna:</b> Kita dilarang merusak lingkungan dan harus menjaga kelestarian alam.</p>

      <h3>2. QS. Ar-Rum Ayat 41</h3>
      <p dir="rtl" style="font-size:25px;color:#17243b">ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ</p>
      <p>Artinya: Telah tampak kerusakan di darat dan di laut disebabkan perbuatan tangan manusia.</p>
      <p><b>Makna:</b> Kerusakan lingkungan banyak terjadi akibat perbuatan manusia sendiri.</p>

      <h3>3. QS. Al-Baqarah Ayat 205</h3>
      <p dir="rtl" style="font-size:25px;color:#17243b">وَيُهْلِكَ الْحَرْثَ وَالنَّسْلَ ۗ وَاللَّهُ لَا يُحِبُّ الْفَسَادَ</p>
      <p>Artinya: Dan merusak tanam-tanaman dan ternak, dan Allah tidak menyukai kerusakan.</p>
      <p><b>Makna:</b> Kita tidak boleh merusak tumbuhan, hewan, dan lingkungan sekitar.</p>

      <h3>4. Hadis Riwayat Muslim</h3>
      <p dir="rtl" style="font-size:25px;color:#17243b">إِمَاطَةُ الْأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ</p>
      <p>Artinya: Menyingkirkan gangguan dari jalan adalah sedekah.</p>
      <p><b>Makna:</b> Membersihkan sampah dan benda yang mengganggu di jalan termasuk perbuatan baik.</p>

      <h3>5. Hadis Riwayat Muslim</h3>
      <p>Jika seorang Muslim menanam pohon atau tanaman, lalu dimakan oleh burung, manusia, atau hewan, maka hal itu menjadi sedekah baginya.</p>
      <p><b>Makna:</b> Menanam dan merawat tumbuhan merupakan perbuatan baik yang mendapat pahala.</p>
    </div>
  `
};

function openMaterial(subject) {
  const section = document.getElementById("materialSection");
  const content = document.getElementById("materialContent");

  content.innerHTML = materials[subject];
  section.hidden = false;

  section.scrollIntoView({ behavior: "smooth" });
}

function closeMaterial() {
  const section = document.getElementById("materialSection");
  section.hidden = true;

  document.getElementById("subjects").scrollIntoView({
    behavior: "smooth"
  });
}
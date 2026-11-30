const topicData = {
  pengantar: {
    index: "TOPIK 01 / 06", title: "Pengantar Himpunan",
    lead: "Dasar untuk memahami materi himpunan.",
    html: `<h3>Pengertian himpunan</h3><p>Himpunan (set) adalah kumpulan atau sekelompok benda yang didefinisikan dengan jelas. Di dalam suatu himpunan, anggota yang termuat di dalamnya disebut elemen, anggota, atau unsur.</p><div class="example-box"><strong>Contoh kumpulan:</strong><br>Kumpulan mahasiswa laki-laki, mahasiswa perempuan, mahasiswa dengan IPK 3 ke atas, dan anggota senat.</div><p>Suatu kumpulan perlu memiliki batasan atau kriteria yang jelas agar keanggotaannya dapat ditentukan.</p>`
  },
  representasi: {
    index: "TOPIK 02 / 06", title: "Representasi Himpunan",
    lead: "Empat cara menyajikan suatu himpunan.",
    html: `<h3>Cara merepresentasikan himpunan</h3><div class="subtopic"><strong>1. Metode Enumerasi (Pendaftaran Anggota)</strong><p>Menuliskan semua anggota di dalam kurung kurawal dan memisahkannya dengan koma. Contoh: A = {2, 3, 5, 7}.</p></div><div class="subtopic"><strong>2. Metode Deskripsi (Kata-kata)</strong><p>Menyebutkan sifat atau syarat keanggotaan dengan kalimat. Contoh: A = {empat bilangan prima pertama}.</p></div><div class="subtopic"><strong>3. Notasi Pembentuk Himpunan</strong><p>Menggunakan variabel dan simbol matematika untuk menyatakan syarat keanggotaan. Contoh pada materi: A = {x | x &lt; 10, x anggota bilangan prima}.</p></div><div class="subtopic"><strong>4. Metode Diagram</strong><p>Himpunan juga dapat direpresentasikan secara grafis, misalnya menggunakan Diagram Venn.</p></div>`
  },
  kardinalitas: {
    index: "TOPIK 03 / 06", title: "Kardinalitas Himpunan",
    lead: "Menghitung banyaknya anggota suatu himpunan.",
    html: `<h3>Apa itu kardinalitas?</h3><p>Kardinalitas himpunan adalah bilangan yang menyatakan banyaknya anggota dari suatu himpunan. Notasinya adalah <strong>n(A)</strong>, dengan A merupakan himpunan.</p><div class="example-box"><strong>Contoh 1</strong><br>A = {1, 4, 7}, maka n(A) = 3.<br>B = {3, 5, 7, 9}, maka n(B) = 4.</div><div class="example-box"><strong>Contoh 2</strong><br>C adalah kumpulan huruf pada kata “MATEMATIKA”. Anggota yang sama cukup ditulis satu kali, sehingga C = {M, A, T, E, I, K}. Jadi n(C) = 6.</div>`
  },
  jenis: {
    index: "TOPIK 04 / 06", title: "Jenis-Jenis Himpunan",
    lead: "Beberapa kategori himpunan yang perlu dikenal.",
    html: `<h3>Jenis-jenis himpunan</h3><div class="subtopic"><strong>Himpunan Kosong</strong><p>Himpunan yang tidak memiliki anggota. Disimbolkan ∅ atau {}.</p></div><div class="subtopic"><strong>Himpunan Terbatas dan Tak Terbatas</strong><p>Himpunan terbatas memiliki jumlah anggota tertentu, sedangkan himpunan tak terbatas memiliki anggota yang tidak bisa dihitung.</p></div><div class="subtopic"><strong>Himpunan Universal (Semesta)</strong><p>Himpunan yang berisi semua objek dalam ruang pembicaraan atau diskusi. Disimbolkan U atau S.</p></div><div class="subtopic"><strong>Himpunan Bagian (Subset)</strong><p>Himpunan yang semua anggotanya merupakan bagian dari himpunan lain. Disimbolkan ⊂.</p></div>`
  },
  operasi: {
    index: "TOPIK 05 / 06", title: "Operasi pada Himpunan",
    lead: "Empat operasi dasar untuk mengolah himpunan.",
    html: `<h3>Operasi dasar himpunan</h3><div class="subtopic"><strong>Penggabungan (Union) · ∪</strong><p>Menggabungkan elemen dari dua himpunan.</p></div><div class="subtopic"><strong>Irisan (Intersection) · ∩</strong><p>Menyaring elemen yang sama dari dua himpunan.</p></div><div class="subtopic"><strong>Selisih (Difference) · −</strong><p>Mencari elemen yang ada di himpunan pertama tetapi tidak ada di himpunan kedua.</p></div><div class="subtopic"><strong>Komplementasi (Complement)</strong><p>Mengidentifikasi elemen yang tidak termasuk dalam suatu himpunan terhadap himpunan universal.</p></div><div class="example-box">Ilustrasi: A = {1, 2, 3} dan B = {3, 4, 5}. Irisan A dan B adalah {3}, karena 3 merupakan anggota keduanya.</div>`
  },
  kuasa: {
    index: "TOPIK 06 / 06", title: "Himpunan Kuasa",
    lead: "Kumpulan seluruh himpunan bagian dari suatu himpunan.",
    html: `<h3>Pengertian himpunan kuasa</h3><p>Himpunan kuasa (power set) adalah himpunan yang seluruh anggotanya merupakan semua himpunan bagian dari suatu himpunan, termasuk himpunan kosong dan himpunan itu sendiri. Notasinya adalah <strong>P(A)</strong>.</p><div class="example-box"><strong>Contoh:</strong> A = {4, 5, 6}<br>Himpunan bagian dengan 0 anggota: ∅<br>Dengan 1 anggota: {4}, {5}, {6}<br>Dengan 2 anggota: {4, 5}, {4, 6}, {5, 6}<br>Dengan 3 anggota: {4, 5, 6}</div><p>Jadi, P(A) = {∅, {4}, {5}, {6}, {4, 5}, {4, 6}, {5, 6}, {4, 5, 6}}. Totalnya adalah 8 anggota.</p>`
  }
};

const detailTitle = document.getElementById('detailTitle');
const detailLead = document.getElementById('detailLead');
const detailIndex = document.getElementById('detailIndex');
const detailContent = document.getElementById('detailContent');

function showTopic(key) {
  const topic = topicData[key];
  if (!topic) return;
  detailTitle.textContent = topic.title;
  detailLead.textContent = topic.lead;
  detailIndex.textContent = topic.index;
  detailContent.innerHTML = topic.html;
  document.getElementById('detailMateri').scrollIntoView({behavior:'smooth', block:'start'});
}
document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => showTopic(button.dataset.open));
});
showTopic('pengantar');

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}));

const questions = [
  {q:'Apa yang dimaksud dengan himpunan?',a:['Kumpulan benda yang didefinisikan dengan jelas','Kumpulan benda secara acak','Satu benda yang berdiri sendiri','Kumpulan angka saja'],correct:0,why:'Himpunan adalah kumpulan atau sekelompok benda yang didefinisikan dengan jelas.'},
  {q:'Apa notasi yang digunakan untuk menyatakan banyak anggota himpunan A?',a:['P(A)','n(A)','A ∪ B','A ⊂ B'],correct:1,why:'Kardinalitas himpunan A dinotasikan dengan n(A).'},
  {q:'Himpunan yang tidak memiliki anggota disebut ...',a:['Himpunan semesta','Himpunan bagian','Himpunan kosong','Himpunan tak terbatas'],correct:2,why:'Himpunan kosong tidak memiliki anggota dan disimbolkan ∅ atau {}.'},
  {q:'Operasi untuk mencari elemen yang sama dari dua himpunan adalah ...',a:['Gabungan','Irisan','Selisih','Komplementasi'],correct:1,why:'Irisan (intersection) mengambil elemen yang sama dari dua himpunan.'},
  {q:'Jika A = {4, 5, 6}, berapa banyak anggota himpunan kuasa P(A) sesuai contoh materi?',a:['3','6','7','8'],correct:3,why:'P(A) pada contoh terdiri dari 8 himpunan bagian, termasuk ∅ dan A sendiri.'}
];
let questionIndex=0, score=0, answered=false;
const questionText=document.getElementById('questionText');
const answerList=document.getElementById('answerList');
const questionCount=document.getElementById('questionCount');
const progressBar=document.getElementById('progressBar');
const quizFeedback=document.getElementById('quizFeedback');
const nextButton=document.getElementById('nextQuestion');
const quizArea=document.getElementById('quizArea');
const quizResult=document.getElementById('quizResult');

function renderQuestion(){
  answered=false;
  const item=questions[questionIndex];
  questionCount.textContent=`PERTANYAAN ${questionIndex+1} / ${questions.length}`;
  progressBar.style.width=`${((questionIndex+1)/questions.length)*100}%`;
  questionText.textContent=item.q;
  quizFeedback.textContent='';
  nextButton.disabled=true;
  nextButton.innerHTML=questionIndex===questions.length-1?'Lihat hasil <span>→</span>':'Jawaban berikutnya <span>→</span>';
  answerList.innerHTML='';
  item.a.forEach((answer,index)=>{
    const button=document.createElement('button');
    button.className='answer-option';
    button.innerHTML=`<span class="option-letter">${String.fromCharCode(65+index)}</span><span></span>`;
    button.querySelector('span:last-child').textContent=answer;
    button.addEventListener('click',()=>chooseAnswer(index));
    answerList.appendChild(button);
  });
}
function chooseAnswer(selected){
  if(answered)return;
  answered=true;
  const item=questions[questionIndex];
  const options=[...answerList.querySelectorAll('button')];
  options.forEach((option,index)=>{
    option.disabled=true;
    if(index===item.correct)option.classList.add('correct');
    if(index===selected && selected!==item.correct)option.classList.add('wrong');
  });
  if(selected===item.correct){score++;quizFeedback.textContent='Benar! '+item.why;quizFeedback.style.color='#168464';}
  else{quizFeedback.textContent='Belum tepat. '+item.why;quizFeedback.style.color='#c15c5c';}
  nextButton.disabled=false;
}
nextButton.addEventListener('click',()=>{
  if(!answered)return;
  questionIndex++;
  if(questionIndex<questions.length)renderQuestion();
  else{
    quizArea.classList.add('hidden');
    quizResult.classList.remove('hidden');
    document.getElementById('resultText').textContent=`Kamu menjawab ${score} dari ${questions.length} pertanyaan dengan benar. Terus semangat belajar!`;
    questionCount.textContent='SELESAI';
    progressBar.style.width='100%';
  }
});
document.getElementById('restartQuiz').addEventListener('click',()=>{
  questionIndex=0;score=0;quizArea.classList.remove('hidden');quizResult.classList.add('hidden');renderQuestion();
});
renderQuestion();

const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('.nav-link')];
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')===`#${entry.target.id}`));
      }
    });
  },{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section=>observer.observe(section));
}
document.getElementById('year').textContent=new Date().getFullYear();

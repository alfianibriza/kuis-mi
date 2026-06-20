import React, { useState, useEffect } from 'react';

// Data Soal Awal dari dokumen
const initialSoalData = [
  { statement: "Arti dari nama Surah Al-Fatihah adalah Pembukaan", answer: true, explanation: "" },
  { statement: "Surah Al-Kautsar adalah surah terpendek dalam Al-Qur'an", answer: true, explanation: "" },
  { statement: "Jumlah ayat dalam Surah Al-Ikhlas 3", answer: false, explanation: "Jumlah ayatnya adalah 4." },
  { statement: "Apabila ada Nun Mati atau Tanwin bertemu dengan huruf Alif disebut Ikhfa’", answer: false, explanation: "Disebut Idhar." },
  { statement: "Nama lain dari Al-Qur'an yang memiliki arti 'Pembeda antara yang hak dan yang bathil' adalah Al-Furqan", answer: true, explanation: "" },
  { statement: "Surah Al-Ma'un berisi sindiran kepada orang-orang yang mendustakan agama seperti menghardik anak yatim", answer: true, explanation: "" },
  { statement: "Al-Qur'an yang tergolong dalam surah Makkiyah diturunkan di kota Mekkah", answer: true, explanation: "" },
  { statement: "At-thahuru syatrul iman, artinya Kebersihan adalah sebagian dari iman", answer: true, explanation: "" },
  { statement: "Jumlah surah yang ada di dalam Al-Qur'an adalah 115", answer: false, explanation: "Jumlahnya adalah 114 surah." },
  { statement: "Ayat pertama dari surah apa yang pertama kali diturunkan kepada Nabi Muhammad SAW di Gua Hira adalah surah Al-Fatihah", answer: false, explanation: "Yang pertama turun adalah surah Al-'Alaq (ayat 1-5)." },
  { statement: "Menyakini bahwa hari kiamat pasti akan datang merupakan perwujudan Rukun Iman yang ke 6", answer: false, explanation: "Merupakan Rukun Iman ke-5." },
  { statement: "Arti dari sifat Asmaul Husna Al-Malik adalah Yang Maha Merajai", answer: true, explanation: "" },
  { statement: "Malaikat yang memiliki tugas meniup sangkakala pada hari kiamat adalah Israfil", answer: true, explanation: "" },
  { statement: "Kitab suci Taurat diturunkan oleh Allah SWT kepada Nabi Daud", answer: false, explanation: "Taurat diturunkan kepada Nabi Musa AS." },
  { statement: "Jumlah nabi dan rasul yang wajib diimani oleh umat Islam ada 25 Nabi dan Rasul", answer: true, explanation: "" },
  { statement: "Malaikat yang bertugas menjaga pintu surga adalah Malaikat Ridwan", answer: true, explanation: "" },
  { statement: "Arti sifat mustahil bagi rasul Al-Kizb adalah Jujur", answer: false, explanation: "Al-Kizb artinya Bohong/Dusta." },
  { statement: "Percaya kepada takdir baik dan takdir buruk dari Allah termasuk rukun iman kepada 6", answer: true, explanation: "" },
  { statement: "Sifat wajib bagi rasul yang berarti 'Dapat dipercaya' adalah Fatonah", answer: false, explanation: "Amanah (Fatonah berarti Cerdas)." },
  { statement: "Kalimat thayyibah takbir adalah Allahu akbar", answer: true, explanation: "" },
  { statement: "Takbir yang dilakukan pada awal mula dimulainya shalat adalah Takbiratul Ihram", answer: true, explanation: "" },
  { statement: "Jika tidak ada air atau dalam kondisi sakit, kita diperbolehkan bersuci menggunakan debu yang bersih atau bertayamum", answer: true, explanation: "" },
  { statement: "Jumlah rakaat shalat fardhu dalam sehari semalam 24 rakaat", answer: false, explanation: "Totalnya adalah 17 rakaat." },
  { statement: "Makmum Masbuq adalah orang yang melakukan ibadah shalat tetapi tertinggal rakaatnya dari imam", answer: true, explanation: "" },
  { statement: "Puasa di bulan Ramadan diwajibkan bagi umat Islam berdasarkan Al-Qur'an Surah Al-Baqarah ayat 183", answer: true, explanation: "" },
  { statement: "I'tidal adalah bangkit atau berdiri tegak kembali setelah melakukan ruku' dalam shalat", answer: true, explanation: "" },
  { statement: "Zakat yang wajib dikeluarkan oleh setiap jiwa umat Islam menjelang Idul Fitri untuk membersihkan diri disebut Zakat Mal", answer: false, explanation: "Disebut Zakat Fitrah." },
  { statement: "Sa'i adalah berlari-lari kecil antara bukit Safa dan Marwah dalam ibadah haji", answer: true, explanation: "" },
  { statement: "Jumlah minimal orang untuk bisa melaksanakan shalat berjamaah adalah 3 orang", answer: false, explanation: "Minimal 2 orang (1 Imam, 1 Makmum)." },
  { statement: "Ibadah shalat diakhiri dengan 2 salam", answer: true, explanation: "" },
  { statement: "Wanita yang menyusui Nabi Muhammad SAW sewaktu beliau masih bayi adalah Halimatus Sa'diyah", answer: true, explanation: "" },
  { statement: "Nabi yang diberi mukjizat tidak hangus terbakar oleh api raja Namrud adalah Nabi Musa", answer: false, explanation: "Itu adalah mukjizat Nabi Ibrahim AS." },
  { statement: "Nabi Muhammad SAW diangkat oleh Allah menjadi seorang Rasul pada usia 40 tahun", answer: true, explanation: "" },
  { statement: "Khulafaur Rasyidin yang pertama bernama Umar bin Khattab", answer: false, explanation: "Yang pertama adalah Abu Bakar Ash-Shiddiq." },
  { statement: "Nabi Muhammad SAW dan para sahabat melakukan hijrah besar-besaran dari kota Mekkah ke kota Yatsrib", answer: true, explanation: "Yatsrib kemudian dikenal dengan nama Madinah." },
  { statement: "Nama paman Nabi Muhammad SAW yang selalu membela dakwah beliau adalah Abu Jahal", answer: false, explanation: "Paman yang selalu membela beliau adalah Abu Thalib." },
  { statement: "Nabi yang mendapatkan mukjizat berupa kapal besar yang menyelamatkan pengikutnya dari banjir bandang adalah Nabi Nuh AS.", answer: true, explanation: "" },
  { statement: "Peristiwa perjalanan malam hari Rasulullah dari Masjidil Haram ke Masjidil Aqsa lalu naik ke Sidratul Muntaha dinamakan Mulid Nabi", answer: false, explanation: "Peristiwa tersebut dinamakan Isra' Mi'raj." },
  { statement: "Sahabat nabi yang mendapat julukan Babul Ilmi atau 'Gerbangnya Ilmu' adalah Ali bin Abi Thalib", answer: true, explanation: "" },
  { statement: "Raja kejam dari Yaman yang memimpin pasukan gajah untuk menghancurkan Ka'bah pada tahun kelahiran Nabi adalah Raja Namrud", answer: false, explanation: "Raja tersebut adalah Raja Abrahah." }
];

// Komponen Ikon (SVG Sebaris)
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const PlayIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>;
const RefreshIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><polyline points="3 3 3 8 8 8"></polyline></svg>;
const BookOpenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>;

// CSS Kustom untuk Animasi
const customStyles = `
  @keyframes popIn {
    0% { transform: scale(0.9); opacity: 0; }
    70% { transform: scale(1.02); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes slideUp {
    0% { transform: translateY(15px); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
  }
  @keyframes fade {
    0% { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-8px); }
  }
  .animate-pop { animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
  .animate-slide-up { animation: slideUp 0.3s ease-out forwards; }
  .animate-fade { animation: fade 0.3s ease-out forwards; }
  .animate-float { animation: float 3s infinite ease-in-out; }
  
  /* Custom Scrollbar for Edit Menu */
  .custom-scrollbar::-webkit-scrollbar { width: 6px; }
  .custom-scrollbar::-webkit-scrollbar-track { background: #f1f1f1; border-radius: 10px; }
  .custom-scrollbar::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 10px; }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
`;

export default function App() {
  // State Aplikasi
  const [bankSoal, setBankSoal] = useState(initialSoalData);
  const [gameState, setGameState] = useState('start'); // start, playing, result, edit
  
  // State Permainan
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedNumQuestions, setSelectedNumQuestions] = useState(10);
  const [feedback, setFeedback] = useState(null);
  
  // State Form Edit
  const [editForm, setEditForm] = useState(null); // null = lihat daftar, object = mode edit/tambah

  // Efek Suara
  const playSound = (isCorrect) => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      if (isCorrect) {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.5);
      } else {
        osc.type = 'square';
        osc.frequency.setValueAtTime(250, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.3);
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {
      console.log("Audio tidak didukung atau diblokir:", e);
    }
  };

  const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  const startGame = (num) => {
    if (bankSoal.length === 0) return; // Mencegah mulai jika soal kosong

    let numToPlay = num === 'Semua' ? bankSoal.length : parseInt(num);
    // Jika soal di bank kurang dari yang dipilih, sesuaikan jumlahnya
    if (numToPlay > bankSoal.length) numToPlay = bankSoal.length;
    
    const shuffled = shuffleArray(bankSoal);
    setQuestions(shuffled.slice(0, numToPlay));
    setCurrentIndex(0);
    setScore(0);
    setFeedback(null);
    setGameState('playing');
  };

  const handleAnswer = (userAnswer) => {
    const currentQuestion = questions[currentIndex];
    const isCorrect = userAnswer === currentQuestion.answer;
    
    playSound(isCorrect);
    
    if (isCorrect) setScore(prev => prev + 1);

    setFeedback({
      isCorrect,
      explanation: currentQuestion.explanation,
      correctAnswerText: currentQuestion.answer ? "Benar" : "Salah"
    });
  };

  const nextQuestion = () => {
    setFeedback(null);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setGameState('result');
    }
  };

  // ----- FUNGSI KELOLA SOAL (EDIT/TAMBAH/HAPUS) -----
  const handleDeleteSoal = (indexToDelete) => {
    const confirmDelete = window.confirm("Apakah Anda yakin ingin menghapus soal ini?");
    if (confirmDelete) {
      setBankSoal(bankSoal.filter((_, idx) => idx !== indexToDelete));
    }
  };

  const handleSaveSoal = () => {
    if (!editForm.statement.trim()) return; // Validasi sederhana

    if (editForm.index === -1) {
      // Tambah soal baru di urutan teratas
      setBankSoal([{ 
        statement: editForm.statement, 
        answer: editForm.answer, 
        explanation: editForm.explanation 
      }, ...bankSoal]);
    } else {
      // Update soal yang ada
      const newBank = [...bankSoal];
      newBank[editForm.index] = { 
        statement: editForm.statement, 
        answer: editForm.answer, 
        explanation: editForm.explanation 
      };
      setBankSoal(newBank);
    }
    setEditForm(null); // Kembali ke daftar
  };


  // ================= RENDER TAMPILAN =================

  // 1. KOMPONEN KELOLA SOAL (EDIT MENU)
  if (gameState === 'edit') {
    return (
      <div className="min-h-screen bg-gray-100 p-4 md:p-8 flex justify-center animate-fade">
        <style>{customStyles}</style>
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl flex flex-col overflow-hidden max-h-[90vh]">
          
          {/* Header Edit */}
          <div className="bg-slate-800 p-4 text-white flex items-center justify-between shadow-md z-10">
            <button 
              onClick={() => { setGameState('start'); setEditForm(null); }}
              className="flex items-center gap-2 hover:bg-slate-700 px-3 py-2 rounded-lg transition-colors"
            >
              <ArrowLeftIcon /> <span className="hidden sm:inline">Kembali</span>
            </button>
            <h2 className="text-xl font-bold">Kelola Bank Soal</h2>
            <div className="w-[88px]"></div> {/* Spacer untuk balancing flex */}
          </div>

          {/* Area Konten Edit */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar bg-slate-50">
            
            {/* Tampilan Form Edit/Tambah */}
            {editForm ? (
              <div className="bg-white p-6 rounded-xl shadow border border-slate-200 animate-slide-up">
                <h3 className="text-xl font-bold mb-6 text-slate-800 border-b pb-2">
                  {editForm.index === -1 ? 'Tambah Soal Baru' : 'Edit Soal'}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pernyataan Soal *</label>
                    <textarea 
                      rows="3"
                      value={editForm.statement}
                      onChange={(e) => setEditForm({...editForm, statement: e.target.value})}
                      className="w-full border-gray-300 rounded-lg shadow-sm p-3 border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="Masukkan pernyataan soal di sini..."
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Kunci Jawaban</label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer bg-green-50 px-4 py-2 rounded-lg border border-green-200 hover:bg-green-100 transition">
                        <input 
                          type="radio" 
                          name="answer" 
                          checked={editForm.answer === true}
                          onChange={() => setEditForm({...editForm, answer: true})}
                          className="w-5 h-5 text-green-600 focus:ring-green-500 cursor-pointer"
                        />
                        <span className="font-semibold text-green-800">BENAR</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer bg-red-50 px-4 py-2 rounded-lg border border-red-200 hover:bg-red-100 transition">
                        <input 
                          type="radio" 
                          name="answer" 
                          checked={editForm.answer === false}
                          onChange={() => setEditForm({...editForm, answer: false})}
                          className="w-5 h-5 text-red-600 focus:ring-red-500 cursor-pointer"
                        />
                        <span className="font-semibold text-red-800">SALAH</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Penjelasan (Opsional)</label>
                    <textarea 
                      rows="2"
                      value={editForm.explanation}
                      onChange={(e) => setEditForm({...editForm, explanation: e.target.value})}
                      className="w-full border-gray-300 rounded-lg shadow-sm p-3 border focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      placeholder="Penjelasan jika jawaban salah..."
                    />
                  </div>
                </div>

                <div className="mt-8 flex justify-end gap-3 border-t pt-4">
                  <button 
                    onClick={() => setEditForm(null)}
                    className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-50 transition"
                  >
                    Batal
                  </button>
                  <button 
                    onClick={handleSaveSoal}
                    disabled={!editForm.statement.trim()}
                    className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-md"
                  >
                    Simpan Soal
                  </button>
                </div>
              </div>
            ) : (
              /* Tampilan Daftar Soal */
              <div className="animate-fade">
                <div className="flex justify-between items-center mb-6">
                  <p className="text-slate-600 font-medium">Total: <span className="font-bold text-slate-900">{bankSoal.length}</span> soal</p>
                  <button 
                    onClick={() => setEditForm({ index: -1, statement: '', answer: true, explanation: '' })}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-xl font-medium flex items-center gap-2 shadow-sm transition-transform active:scale-95"
                  >
                    <PlusIcon /> <span className="hidden sm:inline">Tambah Soal Baru</span>
                  </button>
                </div>

                {bankSoal.length === 0 ? (
                  <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
                    <p className="text-gray-500 mb-4">Belum ada soal di bank soal.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {bankSoal.map((soal, idx) => (
                      <div key={idx} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col sm:flex-row justify-between gap-4 hover:shadow-md transition">
                        <div className="flex-1">
                          <div className="flex items-start gap-2">
                            <span className="text-sm font-bold text-slate-400 mt-0.5">{idx + 1}.</span>
                            <p className="font-medium text-slate-800 line-clamp-2">{soal.statement}</p>
                          </div>
                          <div className="mt-2 pl-6 flex items-center gap-3 text-sm">
                            <span className={`px-2 py-0.5 rounded text-xs font-bold ${soal.answer ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {soal.answer ? 'BENAR' : 'SALAH'}
                            </span>
                            {soal.explanation && (
                              <span className="text-slate-500 italic truncate max-w-xs" title={soal.explanation}>
                                Penjelasan: {soal.explanation}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 pl-6 sm:pl-0">
                          <button 
                            onClick={() => setEditForm({ ...soal, index: idx })}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title="Edit Soal"
                          >
                            <EditIcon />
                          </button>
                          <button 
                            onClick={() => handleDeleteSoal(idx)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                            title="Hapus Soal"
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. KOMPONEN LAYAR MULAI
  if (gameState === 'start') {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-4 animate-fade relative">
        <style>{customStyles}</style>
        
        {/* Tombol Akses Edit Soal (Pojok Kanan Atas) */}
        <button 
          onClick={() => setGameState('edit')}
          className="absolute top-4 right-4 bg-white hover:bg-slate-100 text-slate-700 px-4 py-2 rounded-xl shadow-sm border border-slate-200 font-medium flex items-center gap-2 transition-all active:scale-95"
        >
          <SettingsIcon /> Kelola Soal
        </button>

        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center animate-pop mt-12">
          <div className="text-green-600 flex justify-center mb-6 animate-float">
            <BookOpenIcon />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Kuis Benar / Salah</h1>
          <p className="text-gray-600 mb-8">Uji pengetahuan Agama Islam kamu dengan kuis interaktif ini.</p>
          
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pilih Jumlah Soal:</label>
            <div className="flex justify-center gap-3 flex-wrap">
              {[10, 20, 'Semua'].map((num) => {
                // Jangan tampilkan opsi jika bank soal kurang dari opsi angka tersebut
                if (typeof num === 'number' && num > bankSoal.length && bankSoal.length > 0) return null;
                
                return (
                  <button
                    key={num}
                    onClick={() => setSelectedNumQuestions(num)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all transform active:scale-95 ${
                      selectedNumQuestions === num 
                        ? 'bg-green-600 text-white shadow-md' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {num === 'Semua' ? `Semua (${bankSoal.length})` : num}
                  </button>
                )
              })}
            </div>
          </div>

          <button 
            onClick={() => startGame(selectedNumQuestions)}
            disabled={bankSoal.length === 0}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-md"
          >
            <PlayIcon /> {bankSoal.length === 0 ? 'Soal Kosong' : 'Mulai Kuis'}
          </button>
          
          {bankSoal.length === 0 && (
            <p className="text-red-500 text-sm mt-3 font-medium animate-fade">Bank soal kosong, silakan klik "Kelola Soal" di pojok kanan atas.</p>
          )}
        </div>
      </div>
    );
  }

  // 3. KOMPONEN LAYAR HASIL
  if (gameState === 'result') {
    const percentage = Math.round((score / questions.length) * 100);
    let message = "";
    if (percentage === 100) message = "Luar Biasa! Sempurna!";
    else if (percentage >= 80) message = "Bagus Sekali!";
    else if (percentage >= 60) message = "Lumayan, tapi bisa lebih baik.";
    else message = "Terus semangat belajar lagi!";

    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-4 animate-fade">
        <style>{customStyles}</style>
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Kuis Selesai!</h2>
          <p className="text-gray-600 mb-6">{message}</p>
          
          <div className="bg-green-100 rounded-2xl p-6 mb-8 animate-pop" style={{ animationDelay: '0.15s', animationFillMode: 'both' }}>
            <div className="text-6xl font-bold text-green-600 mb-2">
              {score} <span className="text-3xl text-green-500">/ {questions.length}</span>
            </div>
            <p className="text-green-800 font-medium">Nilai Akhir: {percentage}</p>
          </div>

          <button 
            onClick={() => setGameState('start')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 shadow-md animate-slide-up"
            style={{ animationDelay: '0.3s', animationFillMode: 'both' }}
          >
            <RefreshIcon /> Ke Menu Utama
          </button>
        </div>
      </div>
    );
  }

  // 4. KOMPONEN LAYAR KUIS (SEDANG BERMAIN)
  const currentQuestion = questions[currentIndex];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 animate-fade">
      <style>{customStyles}</style>
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg overflow-hidden flex flex-col transform transition-all duration-300">
        
        {/* Header Progress */}
        <div className="bg-green-600 p-4 text-white flex justify-between items-center">
          <span className="font-semibold">Soal {currentIndex + 1} dari {questions.length}</span>
          <span className="bg-green-700 px-3 py-1 rounded-full text-sm font-medium">Skor: {score}</span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 h-1.5">
          <div 
            className="bg-green-400 h-1.5 transition-all duration-500 ease-out" 
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>

        {/* Content Area */}
        <div className="p-6 md:p-8 flex-1 flex flex-col justify-center relative min-h-[400px]">
          <div key={currentIndex} className="animate-slide-up mb-auto">
            <p className="text-xl md:text-2xl text-gray-800 text-center font-medium leading-relaxed mt-4">
              "{currentQuestion.statement}"
            </p>
          </div>

          {!feedback ? (
            <div className="grid grid-cols-2 gap-4 mt-8 animate-fade" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
              <button 
                onClick={() => handleAnswer(true)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-md transition-all transform hover:-translate-y-1 hover:shadow-lg active:scale-95"
              >
                BENAR
              </button>
              <button 
                onClick={() => handleAnswer(false)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-4 rounded-xl shadow-md transition-all transform hover:-translate-y-1 hover:shadow-lg active:scale-95"
              >
                SALAH
              </button>
            </div>
          ) : (
            <div className="mt-8 animate-slide-up">
              <div className={`p-4 rounded-xl flex flex-col items-center mb-6 text-center border-2 transition-all ${feedback.isCorrect ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 text-white animate-pop ${feedback.isCorrect ? 'bg-green-500' : 'bg-red-500'}`} style={{ animationDelay: '0.1s' }}>
                  {feedback.isCorrect ? <CheckIcon /> : <XIcon />}
                </div>
                <h3 className="font-bold text-lg mb-1 animate-fade" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
                  {feedback.isCorrect ? 'Jawaban Anda Tepat!' : 'Ops, Jawaban Kurang Tepat!'}
                </h3>
                <p className="text-sm opacity-90 mb-2 animate-fade" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
                  Jawaban yang benar adalah <strong>{feedback.correctAnswerText}</strong>.
                </p>
                
                {feedback.explanation && (
                  <div className="bg-white/60 w-full p-3 rounded-lg mt-2 text-sm italic border border-white animate-fade" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
                    <span className="font-semibold block not-italic mb-1">Penjelasan:</span>
                    {feedback.explanation}
                  </div>
                )}
              </div>
              <button 
                onClick={nextQuestion}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-md transition-all transform hover:-translate-y-1 hover:shadow-lg active:scale-95"
              >
                Lanjut ke Soal Berikutnya
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
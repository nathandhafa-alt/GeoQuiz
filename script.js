
// Bank Data Kuis (Menggunakan CDN Gambar Bendera Terpercaya)
const quizData = [
    {
        flagUrl: "https://flagcdn.com/w320/id.png",
        options: ["Malaysia", "Indonesia", "Filipina", "Thailand"],
        answer: "Indonesia"
    },
    {
        flagUrl: "https://flagcdn.com/w320/jp.png",
        options: ["Korea Selatan", "Tiongkok", "Jepang", "Vietnam"],
        answer: "Jepang"
    },
    {
        flagUrl: "https://flagcdn.com/w320/br.png",
        options: ["Argentina", "Kolombia", "Meksiko", "Brasil"],
        answer: "Brasil"
    },
    {
        flagUrl: "https://flagcdn.com/w320/fr.png",
        options: ["Prancis", "Italia", "Jerman", "Inggris"],
        answer: "Prancis"
    },
    {
        flagUrl: "https://flagcdn.com/w320/eg.png",
        options: ["Turki", "Mesir", "Arab Saudi", "Maroko"],
        answer: "Mesir"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w320/af.webp?v=un",
        options: ["Kirgiztan", "Afganistan", "India", "Maroko"],
        answer: "Afganistan"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/as.webp",
        options: ["Samoa", "Afrika selatan", "Korea Utara", "Belarus"],
        answer: "Samoa"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/bb.webp",
        options: ["Belize", "Bahamas", "Barbados", "Bolivia"],
        answer: "Barbados"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/sz.webp",
        options: ["Eswatini", "Zambia", "Zimbabwe", "Namibia"],
        answer: "Eswatini"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/gi.webp",
        options: ["Gabon", "Ghana", "Guinea", "Gibraltar"],
        answer: "Gibraltar"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/nr.webp",
        options: ["Cape Verde", "Nepal", "Nauru", "Nigeria"],
        answer: "Nauru"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/gl.webp",
        options: ["Monako", "Greenland", "Guatemala", "Gambia"],
        answer: "Greenland"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/gt.webp",
        options: ["Guatemala", "Guyana", "Grenada", "Gambia"],
        answer: "Guatemala"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/mu.webp",
        options: ["Mauritania", "Mauritius", "Malawi", "Madagascar"],
        answer: "Mauritius"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/se.webp",
        options: ["Selandia Baru", "Swedia", "Swiss", "Norwegia"],
        answer: "Swedia"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/ne.webp",
        options: ["Niger", "Nigeria", "Namibia", "India"],
        answer: "Niger"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/qa.webp",
        options: ["Qatar", "Bahrain", "Namibia", "Meksiko"],
        answer: "Qatar"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/bt.webp",
        options: ["Sri langka", "Bhutan", "India", "China"],
        answer: "Bhutan"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/lr.webp",
        options: ["Amerika serikat", "Libya", "Liberia", "Malawi"],
        answer: "Liberia"
    },
    {
        flagUrl: "https://flagpedia.net/data/flags/w1160/ps.webp",
        options: ["Palestina", "UAE", "Yordania", "Thailand"],
        answer: "Palestina"
    }
];

// Elemen DOM
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionNumberText = document.getElementById('question-number');
const liveScoreText = document.getElementById('live-score');
const progressBar = document.getElementById('progress-bar');
const flagImage = document.getElementById('flag-image');
const clueText = document.getElementById('clue-text');
const optionsContainer = document.getElementById('options-container');
const finalScoreText = document.getElementById('final-score');
const resultMessageText = document.getElementById('result-message');

// State Aplikasi
let currentQuestionIndex = 0;
let score = 0;

// Event Listener Tombol Navigasi
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        setNextQuestion();
    } else {
        showResults();
    }
});

// Memulai Kuis Baru
function startQuiz() {
    startScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    quizScreen.classList.add('active');

    currentQuestionIndex = 0;
    score = 0;
    liveScoreText.innerText = score;

    // Mengacak urutan soal agar tidak monoton tiap kali dimainkan kembali
    quizData.sort(() => Math.random() - 0.5);

    setNextQuestion();
}

// Menyiapkan Pertanyaan Selanjutnya
function setNextQuestion() {
    resetState();
    showQuestion(quizData[currentQuestionIndex]);
}

// Menampilkan Komponen Pertanyaan ke Layar
function showQuestion(questionData) {
    // Update Nomor Pertanyaan & Progress Bar
    questionNumberText.innerText = `${currentQuestionIndex + 1}/${quizData.length}`;
    const progressPercent = (currentQuestionIndex / quizData.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Pasang Gambar dan Petunjuk Soal
    flagImage.src = questionData.flagUrl;
    clueText.innerHTML = `<i class="fa-solid fa-lightbulb"></i> Petunjuk: ${questionData.clue}`;

    // Mengacak Pilihan Jawaban
    const shuffledOptions = [...questionData.options].sort(() => Math.random() - 0.5);

    // Render Pilihan Jawaban dalam Bentuk Tombol
    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(button, questionData.answer));
        optionsContainer.appendChild(button);
    });
}

// Reset Tampilan Pilihan Tombol Sebelumnya
function resetState() {
    nextBtn.classList.add('hide');
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

// Logika Pemeriksaan Jawaban Benar / Salah
function selectAnswer(selectedButton, correctAnswer) {
    const isCorrect = selectedButton.innerText === correctAnswer;

    if (isCorrect) {
        selectedButton.classList.add('correct');
        score += 5; // 20 soal x 5 poin = Maksimal Skor 100
        liveScoreText.innerText = score;
    } else {
        selectedButton.classList.add('wrong');
    }

    // Kunci semua tombol agar tidak bisa diklik ulang, dan tunjukkan jawaban yang benar
    Array.from(optionsContainer.children).forEach(button => {
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
        button.disabled = true;
    });

    // Mengisi penuh progress bar jika berada di pertanyaan terakhir
    if (currentQuestionIndex + 1 === quizData.length) {
        progressBar.style.width = '100%';
    }

    nextBtn.classList.remove('hide');
}

// Menampilkan Ringkasan Hasil Kuis
function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    finalScoreText.innerText = score;

    // Pesan penutup kondisional berdasarkan skor yang didapat
    if (score === 100) {
        resultMessageText.innerText = "Luar biasa! Skor Sempurna! Anda seorang Geografer Profesional! 🌍🏆";
    } else if (score >= 60) {
        resultMessageText.innerText = "Kerja bagus! Wawasan Anda mengenai negara-negara di dunia sudah sangat luas. 👍";
    } else {
        resultMessageText.innerText = "Jangan berkecil hati! Mari coba lagi dan perluas pengetahuan tokomu. 📚";
    }
}

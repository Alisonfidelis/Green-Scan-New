const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const uploadContent = document.getElementById('upload-content');
const previewContainer = document.getElementById('preview-container');
const imagePreview = document.getElementById('image-preview');
const btnRemove = document.getElementById('btn-remove');
const btnAnalyze = document.getElementById('btn-analyze');
const loadingBox = document.getElementById('loading-box');
const resultBox = document.getElementById('result-box');

const detectedFood = document.getElementById('detected-food');
const estimatedTime = document.getElementById('estimated-time');
const aiRecommendation = document.getElementById('ai-recommendation');
const statusBadge = document.getElementById('status-badge');

const mockAIResults = [
    { alimento: "Uva Niágara", tempo: "Consumir em até 4 dias", status: "bom", textoStatus: "Fresco / Seguro", recomendacao: "Engaço verde e firme detectado. Mantenha em um pote fechado dentro da geladeira sem lavar." },
    { alimento: "Uva Vitória", tempo: "Consumir em até 24 horas", status: "atencao", textoStatus: "Muito Madura", recomendacao: "Algumas uvas estão se soltando facilmente do cacho. Ideal para consumo imediato ou geleias." },
    { alimento: "Morango Nacional", tempo: "Descarte Recomendado", status: "critico", textoStatus: "Crítico / Mofado", recomendacao: "Presença visível de mofo esbranquiçado na base da fruta. Descarte para sua segurança." },
    { alimento: "Morango Orgânico", tempo: "Consumir em até 2 dias", status: "bom", textoStatus: "Maduro Fresco", recomendacao: "Coloração vermelha vibrante. Consuma rápido ou guarde com papel toalha no fundo do pote." },
    { alimento: "Banana Prata", tempo: "Consumir em até 2 dias", status: "atencao", textoStatus: "Muito Madura", recomendacao: "A casca apresenta várias manchas escuras. O fruto está muito doce, ideal para bolos e vitaminas." },
    { alimento: "Tomate Italiano", tempo: "Consumir em até 5 dias", status: "bom", textoStatus: "Fresco / Perfeito", recomendacao: "Firmeza ideal e casca com cor vermelha uniforme. Armazene fora da geladeira." },
    { alimento: "Maçã Gala", tempo: "Consumir em até 10 dias", status: "bom", textoStatus: "Excelente Estado", recomendacao: "Casca firme e brilhante sem nenhum sinal de amassados. Ótima durabilidade na gaveta." },
    { alimento: "Abacate Margarida", tempo: "Consumir em até 48 horas", status: "atencao", textoStatus: "Pronto para Consumo", recomendacao: "A casca cede levemente ao toque. Está no ponto perfeito para fazer guacamole." },
    { alimento: "Laranja Pêra", tempo: "Consumir em até 7 dias", status: "bom", textoStatus: "Fresco", recomendacao: "Casca espessa, pesada e cheia de suco. Excelente para sucos naturais ricos em Vitamina C." }
];

// LIGAÇÃO SUPER DIRETA PARA ABRIR A CÂMERA/GALERIA
dropZone.addEventListener('click', (e) => {
    if (e.target !== btnRemove && !btnRemove.contains(e.target)) {
        fileInput.click();
    }
});

fileInput.addEventListener('change', function() {
    if (this.files && this.files[0]) {
        handleFile(this.files[0]);
    }
});

// EVENTO CORRIGIDO DE CARREGAMENTO SEM TRAVAS DE FORMATO
function handleFile(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        imagePreview.src = e.target.result;
        uploadContent.classList.add('hidden');
        previewContainer.classList.remove('hidden');
        btnAnalyze.disabled = false;
        resultBox.classList.add('hidden');
    }
    
    reader.readAsDataURL(file);
}

btnRemove.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation(); 
    fileInput.value = '';
    imagePreview.src = '';
    previewContainer.classList.add('hidden');
    uploadContent.classList.remove('hidden');
    btnAnalyze.disabled = true;
    resultBox.classList.add('hidden');
});

// SIMULAÇÃO DA INTELIGÊNCIA ARTIFICIAL
btnAnalyze.addEventListener('click', () => {
    btnAnalyze.disabled = true;
    loadingBox.classList.remove('hidden');
    resultBox.classList.add('hidden');

    setTimeout(() => {
        const randomIndex = Math.floor(Math.random() * mockAIResults.length);
        const data = mockAIResults[randomIndex];

        detectedFood.textContent = data.alimento;
        estimatedTime.textContent = data.tempo;
        aiRecommendation.textContent = data.recomendacao;
        
        statusBadge.textContent = data.textoStatus;
        statusBadge.className = `badge ${data.status}`;

        loadingBox.classList.add('hidden');
        resultBox.classList.remove('hidden');
        btnAnalyze.disabled = false;
    }, 2000);
});

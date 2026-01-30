// ====================================================================
// PORTFÓLIO DE TATUAGENS - TATTOO STUDIO TEMPLATE
// ====================================================================
// Tecnologias: HTML5, CSS3, JavaScript Vanilla
// Funcionalidade: Sistema completo de portfólio e agendamento
// ====================================================================

// ====================================================================
// PORTFÓLIO - ARRAY COM IMAGENS DEMONSTRATIVAS
// ====================================================================
// Total: 24 imagens organizadas em 8 categorias (3 por categoria)
// Nomes exatos dos arquivos na pasta /imgs/
// ====================================================================
const portfolioImages = [
    // Cyber Tribal (3 imagens)
    { id: 1, category: 'cybertribal', title: 'Cyber Tribal', image: 'imgs/cybertribal.jpg' },
    { id: 2, category: 'cybertribal', title: 'Cyber Tribal', image: 'imgs/cybertribal2.jpg' },
    { id: 3, category: 'cybertribal', title: 'Cyber Tribal', image: 'imgs/cybertribal3.jpg' },
    
    // Fine Line/Delicada (3 imagens)
    { id: 4, category: 'fineline', title: 'Fine Line', image: 'imgs/DELICADA_FINE LINE1.jpg' },
    { id: 5, category: 'fineline', title: 'Fine Line', image: 'imgs/DELICADA_FINE LINE2.jpg' },
    { id: 6, category: 'fineline', title: 'Fine Line', image: 'imgs/DELICADA_FINE LINE3.jpg' },
    
    // Escrita (3 imagens)
    { id: 7, category: 'escrita', title: 'Escrita', image: 'imgs/escrita1.jpg' },
    { id: 8, category: 'escrita', title: 'Escrita', image: 'imgs/escrita2.jpg' },
    { id: 9, category: 'escrita', title: 'Escrita', image: 'imgs/escrita3.jpg' },
    
    // Fechamentos (3 imagens)
    { id: 10, category: 'fechamento', title: 'Fechamento', image: 'imgs/FECHAMENTOS1.jpg' },
    { id: 11, category: 'fechamento', title: 'Fechamento', image: 'imgs/FECHAMENTOS2.jpg' },
    { id: 12, category: 'fechamento', title: 'Fechamento', image: 'imgs/FECHAMENTOS3.jpg' },
    
    // Floral (3 imagens)
    { id: 13, category: 'floral', title: 'Floral', image: 'imgs/FLORAL1.jpg' },
    { id: 14, category: 'floral', title: 'Floral', image: 'imgs/FLORAL2.jpg' },
    { id: 15, category: 'floral', title: 'Floral', image: 'imgs/FLORAL3.jpg' },
    
    // Realismo (3 imagens)
    { id: 16, category: 'realismo', title: 'Realismo', image: 'imgs/REALISMO1.jpg' },
    { id: 17, category: 'realismo', title: 'Realismo', image: 'imgs/REALISMO2.jpg' },
    { id: 18, category: 'realismo', title: 'Realismo', image: 'imgs/REALISMO3.jpg' },
    
    // Old School (3 imagens)
    { id: 19, category: 'oldschool', title: 'Old School', image: 'imgs/OLD SCHOOL1.jpg' },
    { id: 20, category: 'oldschool', title: 'Old School', image: 'imgs/OLD SCHOOL2.jpg' },
    { id: 21, category: 'oldschool', title: 'Old School', image: 'imgs/OLD SCHOOL3.jpg' },
    
    // Outros (3 imagens)
    { id: 22, category: 'outros', title: 'Outros', image: 'imgs/OUTROS1.jpg' },
    { id: 23, category: 'outros', title: 'Outros', image: 'imgs/OUTROS2.jpg' },
    { id: 24, category: 'outros', title: 'Outros', image: 'imgs/OUTROS3.jpg' }
];

// Log simplificado do portfólio
console.log(`📸 Portfólio Tattoo Studio: ${portfolioImages.length} imagens disponíveis`);

// ====================================================================
// VARIÁVEIS GLOBAIS DO SISTEMA
// ====================================================================
// Controlam o estado da aplicação e filtros ativos
// ====================================================================
let currentFilter = 'all';     // Filtro atualmente selecionado
let currentImageIndex = 0;      // Índice da imagem atual no modal
let filteredImages = [];        // Array com imagens filtradas

// ====================================================================
// ELEMENTOS DO DOM - CACHE DE REFERÊNCIAS
// ====================================================================
// Armazena referências aos elementos HTML para melhor performance
// Evita consultas repetidas ao DOM
// ====================================================================
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');
const portfolioGallery = document.querySelector('.portfolio-gallery');
const filterButtons = document.querySelectorAll('.filter-btn');
// Elementos do modal
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.querySelector('.modal-close');
const modalPrev = document.querySelector('.modal-prev');
const modalNext = document.querySelector('.modal-next');
const appointmentForm = document.getElementById('appointmentForm');

// ====================================================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ====================================================================
// Executa quando o DOM está completamente carregado
// Inicializa todos os módulos do sistema
// ====================================================================
document.addEventListener('DOMContentLoaded', () => {
    /**
     * Inicializa todo o sistema quando o DOM estiver carregado
     * Processo:
     * 1. Inicializa navegação mobile
     * 2. Inicializa portfólio
     * 3. Inicializa formulário
     * 4. Inicializa modais
     * 5. Log de sucesso
     */
    function initApp() {
        // Inicializa componentes principais
        initMobileNavigation();
        initPortfolio();
        initAppointmentForm();
        initModals();
        
        // Log simplificado
        console.log('🎨 Tattoo Studio Portfolio - Sistema inicializado!');
    }
    initApp();
});

// ====================================================================
// SISTEMA DE MENU MOBILE
// ====================================================================
// Controla a abertura/fechamento do menu hamburguer em dispositivos móveis
// Alterna classes CSS para animação do menu e do botão
// ====================================================================
function initMobileNavigation() {
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');    // Mostra/esconde menu
            hamburger.classList.toggle('active');  // Anima botão hamburguer
        });
        
        // Fecha menu ao clicar em um link (mobile)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ====================================================================
// SISTEMA DE SCROLL SUAVE
// ====================================================================
// Implementa navegação suave entre seções
// ====================================================================
function initSmoothScroll() {
    // Seleciona todos os links internos (âncoras)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Scroll suave para a seção
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Fecha menu mobile se estiver aberto
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
}

// ====================================================================
// MÓDULO DE PORTFÓLIO - RENDERIZAÇÃO E FILTRAGEM
// ====================================================================

// Inicializa o sistema de portfólio
// Renderiza todos os itens inicialmente com filtro 'all'
function initPortfolio() {
    renderPortfolio('all');
    
    // Adiciona eventos aos botões de filtro
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove classe active de todos os botões
            filterButtons.forEach(b => b.classList.remove('active'));
            // Adiciona classe active ao botão clicado
            this.classList.add('active');
            // Filtra galeria
            const filter = this.getAttribute('data-filter');
            renderPortfolio(filter);
        });
    });
}

// Renderiza o portfólio baseado no filtro selecionado
// Processo:
// 1. Atualiza filtro global
// 2. Filtra array de imagens baseado na categoria
// 3. Limpa galeria atual
// 4. Cria e insere elementos HTML com lazy loading simplificado
// 5. Adiciona eventos de click para cada item
function renderPortfolio(filter) {
    currentFilter = filter;
    
    // Filtra imagens baseado na categoria
    filteredImages = filter === 'all' 
        ? portfolioImages 
        : portfolioImages.filter(img => img.category === filter);
    
    // Limpa galeria atual
    portfolioGallery.innerHTML = '';
    
    // Cria e insere elementos HTML com lazy loading simplificado
    filteredImages.forEach((image, index) => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.setAttribute('data-category', image.category);
        
        // HTML simplificado sem placeholders complexos
        portfolioItem.innerHTML = `
            <div class="portfolio-image-wrapper">
                <img src="${image.image}" 
                     alt="${image.title}" 
                     loading="lazy" 
                     decoding="async"
                     style="width: 100%; height: 250px; object-fit: cover; display: block;"
                     onerror="this.onerror=null; this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUwIiBoZWlnaHQ9IjI1MCIgdmlld0JveD0iMCAwIDI1MCAyNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyNTAiIGhlaWdodD0iMjUwIiBmaWxsPSIjMmEyYTJhIi8+Cjx0ZXh0IHg9IjEyNSIgeT0iMTI1IiBmaWxsPSIjODhiYzhiIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjE0Ij7wn5iGPC90ZXh0Pgo8L3N2Zz4='; this.alt='Imagem não encontrada';">
                <div class="portfolio-overlay">
                    <div class="portfolio-info">
                        <h3>${image.title}</h3>
                        <span class="category-badge">${image.category}</span>
                    </div>
                </div>
            </div>
        `;
        
        // Adiciona evento de click para abrir modal
        portfolioItem.addEventListener('click', () => openModal(index));
        portfolioGallery.appendChild(portfolioItem);
    });
    
    // Log simplificado para depuração
    console.log(`📸 ${filteredImages.length} imagens carregadas - Categoria: ${filter}`);
}

// ====================================================================
// SISTEMA DE MODAL - VISUALIZAÇÃO AMPLIADA
// ====================================================================

/**
 * Inicializa o sistema de modais
 * Configura todos os event listeners do modal
 */
function initModals() {
    // Verifica se os elementos do modal existem
    if (!modal || !modalImage || !modalClose) {
        console.log('⚠️ Elementos do modal não encontrados');
        return;
    }
    
    // Event listeners já configurados no final do arquivo
    console.log('🖼️ Sistema de modais inicializado');
}

/**
 * Abre o modal com a imagem selecionada
 * @param {number} index - Índice da imagem no array filteredImages
 * 
 * Funcionalidades:
 * - Atualiza índice global
 * - Carrega imagem no modal
 * - Exibe modal com animação
 * - Bloqueia scroll do body
 */
function openModal(index) {
    currentImageIndex = index;
    updateModalImage();
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Previne scroll duplo
}

/**
 * Fecha o modal e restaura comportamento normal
 */
function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaura scroll
}

/**
 * Atualiza a imagem exibida no modal
 * Usa o índice atual para buscar no array filteredImages
 */
function updateModalImage() {
    if (filteredImages[currentImageIndex]) {
        modalImage.src = filteredImages[currentImageIndex].image;
        modalImage.alt = filteredImages[currentImageIndex].title;
    }
}

/**
 * Navega para próxima imagem (circular)
 * Volta ao início quando chegar ao fim
 */
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    updateModalImage();
}

/**
 * Navega para imagem anterior (circular)
 * Vai para o fim quando estiver no início
 */
function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    updateModalImage();
}

// ====================================================================
// EVENT LISTENERS DO MODAL
// ====================================================================
// Configura todos os eventos de interação com o modal
// Suporte para mouse, teclado e touch
// ====================================================================
modalClose.addEventListener('click', closeModal);           // Botão fechar
modalNext.addEventListener('click', nextImage);           // Botão próxima
modalPrev.addEventListener('click', prevImage);           // Botão anterior

// Fecha modal ao clicar fora da imagem (background)
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

// ====================================================================
// NAVEGAÇÃO POR TECLADO
// ====================================================================
// Suporte completo para navegação via teclado
// ESC: Fecha modal | Setas: Navega entre imagens
// ====================================================================
document.addEventListener('keydown', function(e) {
    if (modal.style.display === 'block') {
        if (e.key === 'Escape') closeModal();     // Fecha modal
        if (e.key === 'ArrowRight') nextImage();   // Próxima imagem
        if (e.key === 'ArrowLeft') prevImage();   // Imagem anterior
    }
});

// ====================================================================
// SUPORTE TOUCH/SWIPE PARA MOBILE
// ====================================================================
// Implementa navegação por gestos em dispositivos móveis
// ====================================================================

// Detecta swipe horizontal para navegar entre imagens
// ====================================================================
let touchStartX = 0;  // Posição inicial do toque
let touchEndX = 0;    // Posição final do toque

// Adiciona eventos touch apenas se os elementos existirem
if (modalImage) {
    // Captura início do toque
    modalImage.addEventListener('touchstart', function(e) {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    // Captura fim do toque e processa swipe
    modalImage.addEventListener('touchend', function(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
}

/**
 * Processa o gesto de swipe
 * Direção: Direita → Próxima | Esquerda → Anterior
 * Threshold: 50px para diferenciar de toques normais
 */
function handleSwipe() {
    if (touchEndX < touchStartX - 50) nextImage();  // Swipe para esquerda
    if (touchEndX > touchStartX + 50) prevImage();  // Swipe para direita
}

// ====================================================================
// SISTEMA DE CUPONS DE DESCONTO
// ====================================================================

// Base de cupons válidos (exemplos genéricos)
const VALID_COUPONS = {
    'CUPOM1': { 
        discount: 5, 
        description: '5% de desconto'
    },
    'CUPOM2': { 
        discount: 10, 
        description: '10% de desconto'
    },
    'PROMO5': { 
        discount: 5, 
        description: '5% de desconto'
    },
    'PROMO10': { 
        discount: 10, 
        description: '10% de desconto'
    }
};

/**
 * Verifica se um cupom é válido
 * @param {string} coupon - Código do cupom a verificar
 * @returns {Object|null} - Informações do cupom ou null se inválido
 */
function validateCoupon(coupon) {
    const upperCoupon = coupon.toUpperCase();
    
    if (VALID_COUPONS[upperCoupon]) {
        return {
            valid: true,
            code: upperCoupon,
            discount: VALID_COUPONS[upperCoupon].discount,
            description: VALID_COUPONS[upperCoupon].description
        };
    }
    
    return {
        valid: false,
        code: upperCoupon,
        discount: 0,
        description: 'Cupom inválido'
    };
}

/**
 * Function 2 - Calcula desconto baseado no cupom
 * @param {string} coupon - Código do cupom
 * @returns {Object} - Informações do desconto aplicado
 */
function calculateDiscount(coupon) {
    const validationResult = validateCoupon(coupon);
    
    if (validationResult.valid) {
        return {
            percent: validationResult.discount,
            description: validationResult.description
        };
    }
    
    return null;
}

// ====================================================================
// SISTEMA DE AGENDAMENTO - FORMULÁRIO E CONTATO
// ====================================================================

/**
 * Function 1 - Inicializa o formulário de agendamento
 * Configura todos os event listeners necessários
 */
function initAppointmentForm() {
    const appointmentForm = document.getElementById('appointmentForm');
    const dateInput = document.getElementById('appointmentDate');
    
    // Configura data mínima (10 dias a partir de hoje)
    if (dateInput) {
        const today = new Date();
        const minDate = new Date(today);
        minDate.setDate(today.getDate() + 10);
        
        // Formata como YYYY-MM-DD para o input date
        const minDateString = minDate.toISOString().split('T')[0];
        dateInput.min = minDateString;
    }
    
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', handleAppointmentSubmit);
    }
}

/**
 * Function 2 - Valida e processa o formulário de agendamento
 * @param {Event} event - Evento de submit do formulário
 * 
 * Processo:
 * 1. Previne envio padrão do formulário
 * 2. Extrai e valida dados dos campos
 * 3. Verifica se há imagem de referência
 * 4. Formata data brasileira DD/MM/YYYY
 * 5. Envia mensagem de contato
 * 6. Exibe feedback visual
 */
function handleAppointmentSubmit(event) {
    event.preventDefault();
    
    console.log('Formulário submetido');
    
    // Coleta dados do formulário
    const data = {
        name: document.getElementById('clientName')?.value,
        email: document.getElementById('clientEmail')?.value,
        date: document.getElementById('appointmentDate')?.value,
        time: document.getElementById('selectedTime')?.value,
        location: document.getElementById('location')?.value,
        description: document.getElementById('tattooDescription')?.value,
        coupon: document.getElementById('couponCode')?.value,
        hasImage: false,
        imageName: ''
    };
    
    console.log('Dados coletados:', data);
    
    // Valida cupom e calcula desconto
    let discountInfo = null;
    if (data.coupon) {
        const coupon = validateCoupon(data.coupon);
        if (coupon) {
            if (coupon.expired) {
                alert(`Cupom expirado! ${coupon.message}`);
                return;
            }
            if (coupon.valid) {
                discountInfo = calculateDiscount(coupon);
                console.log('Cupom válido:', discountInfo);
            }
        } else {
            console.log('Cupom inválido:', data.coupon);
        }
    }
    
    // Validação básica
    if (!data.name || !data.email || !data.date || !data.time || !data.description) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    // Validação de data (mínimo 10 dias)
    const selectedDate = new Date(data.date);
    const today = new Date();
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 10);
    
    if (selectedDate < minDate) {
        alert('Por favor, escolha uma data com no mínimo 10 dias de antecedência.');
        return;
    }
    
    console.log('Enviando mensagem de contato...');
    sendContactMessage(data, discountInfo);
}

/**
 * Function 1 - Validação do formulário completo
 * Pega os dados do formulário e valida se todos os campos obrigatórios estão preenchidos
 * Retorna true se válido, false se inválido
 */
function validateAppointmentForm() {
    const name = document.getElementById('clientName').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const description = document.getElementById('tattooDescription').value.trim();
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('selectedTime').value;
    const location = document.getElementById('location').value;
    
    // Validação de campos obrigatórios
    if (!name || !email || !phone || !description || !date || !time || !location) {
        showMessage('Por favor, preencha todos os campos obrigatórios.', 'error');
        return false;
    }
    
    // Validação de e-mail
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showMessage('Por favor, insira um e-mail válido.', 'error');
        return false;
    }
    
    // Validação de telefone (formato brasileiro)
    const phoneRegex = /^\(?\d{2}\)? ?\d{4,5}-?\d{4}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        showMessage('Por favor, insira um telefone válido no formato (XX) XXXXX-XXXX.', 'error');
        return false;
    }
    
    // Validação de data (mínimo 7 dias)
    const selectedDateObj = new Date(date);
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 7);
    
    if (selectedDateObj < minDate) {
        showMessage('Agendamentos devem ser feitos com no mínimo 7 dias de antecedência.', 'error');
        return false;
    }
    
    return true;
}

/**
 * Function 2 - Coleta e organiza dados do formulário
 * Pega todos os dados dos campos e retorna um objeto estruturado
 * Inclui validação do cupom se preenchido
 */
function getAppointmentData() {
    return {
        name: document.getElementById('clientName').value.trim(),
        email: document.getElementById('clientEmail').value.trim(),
        phone: document.getElementById('clientPhone').value.trim(),
        description: document.getElementById('tattooDescription').value.trim(),
        date: document.getElementById('selectedDate').value,
        time: document.getElementById('selectedTime').value,
        location: document.getElementById('location').value,
        coupon: document.getElementById('couponCode').value.trim().toUpperCase() || null
    };
}

/**
 * Function 3 - Processa o envio do formulário
 * Valida dados e prepara mensagem de contato
 * @param {Event} e - Evento de submit do formulário
 */
appointmentForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede envio tradicional do formulário
    
    // Valida se uma data foi selecionada
    if (!selectedDate) {
        showMessage('Por favor, selecione uma data no calendário.', 'error');
        return;
    }
    
    // Function 1 - Validação completa do formulário
    if (!validateAppointmentForm()) {
        return; // Se inválido, para aqui
    }
    
    // Function 2 - Coleta dados organizados
    const formData = getAppointmentData();
    
    // Function 4 - Prepara mensagem de contato
    sendContactMessage(formData);
});

/**
 * Function 4 - Prepara mensagem de contato
 * @param {Object} data - Dados do agendamento
 * 
 * Processo:
 * 1. Formata mensagem personalizada com template string
 * 2. Exibe mensagem para cópia ou envio manual
 * 3. Mostra confirmação para usuário
 * 4. Limpa formulário após envio
 */
function sendContactMessage(data, discountInfo) {
    // Configuração de contato (personalize conforme necessário)
    const contactInfo = 'Configure seu método de contato aqui';
    
    // Converte código do local para texto amigável com endereço
    let locationText = '';
    if (data.location === 'estudio') {
        locationText = '📍 Studio - Endereço do Studio';
    } else {
        locationText = '📍 Studio - Endereço do Studio';
    }
    
    // Formata mensagem personalizada conforme solicitado
    let message = `Olá! Gostaria de agendar uma tattoo. 🎨\n\n`;
    message += `👤 Nome: ${data.name}\n`;
    message += `📅 Data: ${data.date}\n`;
    message += `⏰ Horário: ${data.time}\n`;
    message += `📍 Local: ${locationText}\n`;
    message += `📧 E-mail: ${data.email}\n`;
    
    // Adiciona informações de cupom e desconto
    if (discountInfo) {
        message += `🎫 Cupom: ${data.coupon.toUpperCase()}\n`;
        message += `💰 **Desconto Aplicado:** ${discountInfo.percent}%\n`;
        message += `   ${discountInfo.description}\n\n`;
    } else if (data.coupon) {
        message += `🎫 Cupom: ${data.coupon} (inválido)\n\n`;
    }
    
    message += `📝 Descrição: ${data.description}\n\n`;
    message += `Aguardo retorno! �`;
    
    // Exibe mensagem em um modal ou alert para cópia
    try {
        // Cria um modal temporário para exibir a mensagem
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: #1a1a1a;
            color: white;
            padding: 30px;
            border-radius: 15px;
            border: 2px solid #8e44ad;
            max-width: 500px;
            z-index: 10000;
            box-shadow: 0 20px 40px rgba(0,0,0,0.8);
        `;
        
        modal.innerHTML = `
            <h3 style="color: #8e44ad; margin-bottom: 15px;">📨 Mensagem de Contato</h3>
            <p style="margin-bottom: 15px;">Copie e envie esta mensagem:</p>
            <textarea readonly style="
                width: 100%;
                height: 300px;
                background: #2a2a2a;
                color: white;
                border: 1px solid #8e44ad;
                border-radius: 8px;
                padding: 10px;
                font-family: monospace;
                font-size: 12px;
            ">${message}</textarea>
            <div style="margin-top: 15px; text-align: center;">
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: #8e44ad;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 5px;
                    cursor: pointer;
                ">Fechar</button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Seleciona automaticamente o texto para cópia
        const textarea = modal.querySelector('textarea');
        textarea.select();
        
        // Feedback melhorado para usuário
        let feedbackMessage = 'Mensagem preparada! Copie e envie por seu canal de contato.\n\n';
        
        if (discountInfo) {
            feedbackMessage += `💰 **Desconto Aplicado:**\n`;
            feedbackMessage += `🏷️ Cupom: ${data.coupon.toUpperCase()}\n`;
            feedbackMessage += `💰 Valor: ${discountInfo.description}\n\n`;
        }
        
        feedbackMessage += `📋 **Resumo do Agendamento:**\n`;
        feedbackMessage += `📅 ${data.date} às ${data.time}\n`;
        feedbackMessage += `📍 ${locationText}\n\n`;
        feedbackMessage += `⏳ Aguarde confirmação!`;
        
        // Exibe feedback temporário
        showFormFeedback(feedbackMessage, 'success');
        
        // Limpa formulário após 3 segundos
        setTimeout(() => {
            clearAppointmentForm();
        }, 3000);
        
    } catch (error) {
        console.error('Erro ao preparar mensagem:', error);
        alert('Erro ao preparar mensagem. Tente novamente ou entre em contato diretamente.');
    }
}

/**
 * Function 4.1 - Envia por Email com Anexo (Alternativa)
 * @param {Object} data - Dados do agendamento
 */
function sendEmailWithAttachment(data) {
    // Formata corpo do email
    let emailBody = `Solicitação de Agendamento - Tattoo Studio\n\n`;
    emailBody += `Nome: ${data.name}\n`;
    emailBody += `Email: ${data.email}\n`;
    emailBody += `Data: ${data.date}\n`;
    emailBody += `Horário: ${data.time}\n`;
    emailBody += `Local: ${data.location}\n`;
    emailBody += `Descrição: ${data.description}\n\n`;
    
    if (data.hasImage) {
        emailBody += `Imagem de referência: Anexada\n`;
    }
    
    // Abre cliente de email com anexo (limitado)
    const emailUrl = `mailto:eduh.tatto@example.com?subject=Agendamento%20Tattoo&body=${encodeURIComponent(emailBody)}`;
    
    try {
        window.open(emailUrl);
        alert('Email aberto! Você pode anexar a imagem manualmente.');
    } catch (error) {
        console.error('Erro ao abrir email:', error);
    }
}

/**
 * Function 7 - Exibe informações sobre o Google Calendar
 * Explica como funciona a integração
 */
function showCalendarInfo() {
    const infoMessage = `📅 **Como funciona o agendamento:**\n\n` +
        `1️⃣ Após preencher o formulário, você receberá uma mensagem para cópia.\n` +
        `2️⃣ Copie e envie por seu canal de contato preferido.\n` +
        `3️⃣ O tatuador receberá seus dados para confirmar.\n` +
        `4️⃣ Aguarde a confirmação do agendamento.\n\n` +
        `✅ **Vantagens:**\n` +
        `• Você não esquece mais seus compromissos\n` +
        `• Comunicação direta com o tatuador\n` +
        `• Fácil de editar ou cancelar\n\n` +
        `🎨 **Importante:** O tatuador confirmará seu agendamento!\n\n` +
        `🚀 **Pronto para usar!**`;
    
    // Exibe mensagem formatada
    alert(infoMessage);
}

/**
 * Function 5 - Limpa formulário após envio
 * Reseta todos os campos e seleções
 */
function clearAppointmentForm() {
    if (appointmentForm) {
        appointmentForm.reset();
    }
    
    // Limpa preview da imagem
    const fileInput = document.getElementById('referenceImage');
    const filePreview = document.getElementById('filePreview');
    const previewImage = document.getElementById('previewImage');
    
    if (fileInput) fileInput.value = '';
    if (previewImage) previewImage.src = '';
    if (filePreview) filePreview.classList.remove('active');
}

/**
 * Exibe mensagens de feedback para o usuário
 * @param {string} text - Texto da mensagem
 * @param {string} type - Tipo da mensagem ('success' ou 'error')
 */
function showMessage(text, type) {
    // Remove mensagem anterior se existir
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Cria elemento de mensagem
    const message = document.createElement('div');
    message.className = 'success-message';
    message.textContent = text;
    message.style.background = type === 'error' ? '#f44336' : '#4CAF50';
    
    // Adiciona ao formulário
    appointmentForm.appendChild(message);
    
    // Remove automaticamente após 5 segundos
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// ====================================================================
// COMPORTAMENTO DINÂMICO DO HEADER
// ====================================================================
// Adiciona efeitos visuais ao header durante o scroll
// Melhora usabilidade e experiência visual
// ====================================================================
function initHeaderScroll() {
    const header = document.querySelector('.header');
    
    // Monitora evento de scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            // Header scrolled: mais opaco e com sombra
            header.style.background = 'rgba(26, 26, 26, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            // Header no topo: mais transparente e sem sombra
            header.style.background = 'rgba(26, 26, 26, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
}

// ====================================================================
// INICIALIZAÇÃO DE EVENT LISTENERS GLOBAIS
// ====================================================================
// Configura eventos que afetam toda a aplicação
// Inclui hover effects e animações por scroll
// ====================================================================
function initEventListeners() {
    // Efeitos hover nos itens do portfólio
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.portfolio-item')) {
            // Adiciona efeito de zoom e elevação
            e.target.closest('.portfolio-item').style.transform = 'translateY(-10px) scale(1.02)';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('.portfolio-item')) {
            // Remove efeito hover
            e.target.closest('.portfolio-item').style.transform = 'translateY(0) scale(1)';
        }
    });
    
    // Animações ao scroll com Intersection Observer
    const observerOptions = {
        threshold: 0.1,                    // 10% do elemento visível
        rootMargin: '0px 0px -50px 0px'    // Margem negativa para animação antecipada
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona animação quando elemento entra na tela
                entry.target.style.animation = 'fadeInUp 0.6s ease-out';
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);
    
    // Observa todas as seções para animação
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0'; // Invisível inicialmente
        observer.observe(section);
    });
}

// ====================================================================
// FUNÇÕES UTILITÁRIAS
// ====================================================================

/**
 * Formata número de telefone para padrão brasileiro
 * @param {string} phone - Número de telefone
 * @returns {string} Telefone formatado (XX) XXXXX-XXXX
 */
function formatPhoneNumber(phone) {
    return phone.replace(/\D/g, '').length === 11 
        ? phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
        : phone;
}

/**
 * Adiciona estado de loading a um botão
 * @param {HTMLElement} element - Elemento a receber loading
 * @param {string} originalText - Texto original do botão
 */
function showLoading(element) {
    element.disabled = true;
    element.innerHTML = '<span class="loading"></span> Processando...';
}

/**
 * Remove estado de loading de um botão
 * @param {HTMLElement} element - Elemento a remover loading
 * @param {string} originalText - Texto original do botão
 */
function hideLoading(element, originalText) {
    element.disabled = false;
    element.innerHTML = originalText;
}

// ====================================================================
// INICIALIZAÇÃO DE ANIMAÇÕES
// ====================================================================
// Adiciona animações escalonadas aos itens do portfólio
// Cria efeito cascata visualmente agradável
// ====================================================================
document.addEventListener('DOMContentLoaded', function() {
    // Adiciona delay animado aos itens do portfólio
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});

// ====================================================================
// FIM DO ARQUIVO - TATTOO STUDIO TEMPLATE
// ====================================================================
// Template para Tatuadores
// Tecnologias: HTML5, CSS3, JavaScript Vanilla
// Funcionalidades: Portfólio, Agendamento, Sistema de Contato
// ====================================================================

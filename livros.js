// ===== SISTEMA DE ZOOM DO HEADER =====
function initializeZoomControls() {
    const zoomIn = document.getElementById('zoom-in');
    const zoomOut = document.getElementById('zoom-out');
    
    let currentZoom = 100;
    
    if (zoomIn && zoomOut) {
        zoomIn.addEventListener('click', function() {
            if (currentZoom < 150) {
                currentZoom += 10;
                document.body.style.zoom = currentZoom + '%';
                console.log(`🔍 Zoom aumentado para: ${currentZoom}%`);
                showNotification(`Zoom: ${currentZoom}%`, 'info');
            } else {
                showNotification('Zoom máximo atingido (150%)', 'info');
            }
        });
        
        zoomOut.addEventListener('click', function() {
            if (currentZoom > 50) {
                currentZoom -= 10;
                document.body.style.zoom = currentZoom + '%';
                console.log(`🔍 Zoom diminuído para: ${currentZoom}%`);
                showNotification(`Zoom: ${currentZoom}%`, 'info');
            } else {
                showNotification('Zoom mínimo atingido (50%)', 'info');
            }
        });

        console.log('✅ Controles de zoom inicializados');
    } else {
        console.log('❌ Controles de zoom não encontrados');
    }
}

// ===== SISTEMA DE REDES SOCIAIS =====
function initializeSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.split('-')[1];
            
            // URLs das redes sociais (substitua pelos links reais)
            const socialUrls = {
                'instagram': 'https://instagram.com/etecmorita',
                'facebook': 'https://facebook.com/etecmorita',
                'twitter': 'https://twitter.com/etecmorita',
                'youtube': 'https://youtube.com/etecmorita'
            };
            
            // Em ambiente real, descomente a linha abaixo:
            // window.open(socialUrls[platform], '_blank');
            
            // Para demonstração, mostra mensagem
            showNotification(`Abrindo ${platform.charAt(0).toUpperCase() + platform.slice(1)}...`, 'info');
        });
    });
}

// ===== INICIALIZAÇÃO DO HEADER =====
function initializeHeaderSystems() {
    console.log('🚀 Inicializando sistema do header...');
    
    initializeZoomControls();
    initializeSocialLinks();
    
    console.log('✅ Header inicializado com sucesso!');
}

// ===== ESTADO DA BIBLIOTECA =====
let libraryState = {
    currentSubject: 'all',
    searchTerm: '',
    books: [],
    currentPdf: null
};

// ===== INICIALIZAÇÃO DA BIBLIOTECA =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Inicializando Biblioteca Digital CPS...');
    
    // Inicializar sistemas do header
    initializeHeaderSystems();

    // Inicializar biblioteca
    initLibrary();
});

function initLibrary() {
    console.log('📚 Inicializando biblioteca digital...');
    
    // Coletar todos os livros da página
    collectBooks();
    
    // Atualizar estatísticas
    updateStatistics();
    
    // Configurar event listeners
    setupEventListeners();
    
    // Configurar filtros
    setupFilters();
    
    console.log('✅ Biblioteca inicializada com sucesso!');
}

function collectBooks() {
    const bookCards = document.querySelectorAll('.book-card');
    libraryState.books = [];
    
    bookCards.forEach(card => {
        const book = {
            element: card,
            subject: card.dataset.subject,
            title: card.dataset.title,
            author: card.querySelector('.book-author').textContent.replace('✍️', '').trim(),
            category: card.querySelector('.book-category').textContent
        };
        libraryState.books.push(book);
    });
    
    console.log(`📖 ${libraryState.books.length} livros coletados`);
}

function updateStatistics() {
    const totalBooks = libraryState.books.length;
    const uniqueSubjects = new Set(libraryState.books.map(book => book.subject)).size;
    
    // Atualizar header
    document.getElementById('totalBooks').textContent = totalBooks;
    document.getElementById('totalSubjects').textContent = uniqueSubjects;
    
    console.log(`📊 Estatísticas atualizadas: ${totalBooks} livros, ${uniqueSubjects} matérias`);
}

function setupEventListeners() {
    // Filtro de matéria
    const subjectFilter = document.getElementById('subjectFilter');
    if (subjectFilter) {
        subjectFilter.addEventListener('change', function() {
            libraryState.currentSubject = this.value;
            filterBooks();
        });
    }
    
    // Busca de livros
    const searchInput = document.getElementById('searchBooks');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            libraryState.searchTerm = this.value.toLowerCase();
            filterBooks();
        });
    }
    
    // Fechar modal ao clicar fora
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('pdfModal');
        if (event.target === modal) {
            closePdfModal();
        }
    });
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closePdfModal();
        }
    });
    
    // Adicionar eventos de clique nos cards de livro
    document.querySelectorAll('.book-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.book-actions')) {
                const downloadBtn = this.querySelector('.cps-btn-primary');
                if (downloadBtn) {
                    const onclick = downloadBtn.getAttribute('onclick');
                    if (onclick) {
                        const pdfFilename = onclick.match(/'([^']+)'/)[1];
                        viewPdf(pdfFilename);
                    }
                }
            }
        });
    });
}

function setupFilters() {
    // Preencher opções de matérias baseadas nos livros existentes
    const subjectFilter = document.getElementById('subjectFilter');
    const subjects = new Set(libraryState.books.map(book => book.subject));
    
    // Manter as opções existentes e adicionar novas se necessário
    const existingOptions = Array.from(subjectFilter.options).map(opt => opt.value);
    
    subjects.forEach(subject => {
        if (!existingOptions.includes(subject)) {
            const option = document.createElement('option');
            option.value = subject;
            option.textContent = formatSubjectName(subject);
            subjectFilter.appendChild(option);
        }
    });
}

function formatSubjectName(subject) {
    const subjectNames = {
        'matematica': 'Matemática',
        'portugues': 'Português',
        'fisica': 'Física',
        'quimica': 'Química',
        'biologia': 'Biologia',
        'historia': 'História',
        'geografia': 'Geografia',
        'ingles': 'Inglês',
        'espanhol': 'Espanhol',
        'filosofia': 'Filosofia',
        'sociologia': 'Sociologia',
        'artes': 'Artes',
        'educacao-fisica': 'Educação Física'
    };
    
    return subjectNames[subject] || subject.charAt(0).toUpperCase() + subject.slice(1);
}

function filterBooks() {
    const books = libraryState.books;
    let visibleCount = 0;
    
    books.forEach(book => {
        const matchesSubject = libraryState.currentSubject === 'all' || book.subject === libraryState.currentSubject;
        const matchesSearch = !libraryState.searchTerm || 
                            book.title.toLowerCase().includes(libraryState.searchTerm) ||
                            book.author.toLowerCase().includes(libraryState.searchTerm) ||
                            book.category.toLowerCase().includes(libraryState.searchTerm);
        
        if (matchesSubject && matchesSearch) {
            book.element.style.display = 'block';
            visibleCount++;
            // Animação de entrada
            book.element.style.animation = 'fadeIn 0.5s ease';
        } else {
            book.element.style.display = 'none';
        }
    });
    
    console.log(`🔍 Filtro aplicado: ${visibleCount} livros visíveis`);
    
    // Mostrar mensagem se não houver resultados
    showNoResultsMessage(visibleCount === 0);
}

function showNoResultsMessage(show) {
    let message = document.getElementById('noResultsMessage');
    
    if (show && !message) {
        message = document.createElement('div');
        message.id = 'noResultsMessage';
        message.className = 'no-results-message cps-card';
        message.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--text-secondary);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 15px; color: var(--cps-azul-claro);"></i>
                <h3 style="color: var(--cps-azul-escuro); margin-bottom: 10px;">Nenhum livro encontrado</h3>
                <p>Tente alterar os filtros ou termos de busca.</p>
            </div>
        `;
        
        const booksContainer = document.getElementById('booksContainer');
        booksContainer.appendChild(message);
    } else if (!show && message) {
        message.remove();
    }
}

// ===== FUNÇÕES GLOBAIS PARA INTERAÇÃO COM LIVROS =====
window.viewPdf = function(pdfFilename) {
    console.log(`📄 Abrindo PDF: ${pdfFilename}`);
    
    libraryState.currentPdf = pdfFilename;
    
    const modal = document.getElementById('pdfModal');
    const pdfTitle = document.getElementById('pdfTitle');
    const pdfDescription = document.getElementById('pdfDescription');
    
    // Encontrar o livro correspondente
    const bookCard = document.querySelector(`[onclick*="${pdfFilename}"]`).closest('.book-card');
    const bookTitle = bookCard.querySelector('.book-title').textContent;
    const bookAuthor = bookCard.querySelector('.book-author').textContent;
    
    // Atualizar modal
    pdfTitle.textContent = bookTitle;
    pdfDescription.textContent = `${bookAuthor} | Arquivo: ${pdfFilename}`;
    
    // Em uma implementação real, aqui carregaria o PDF
    // Por enquanto, mostra um placeholder
    const pdfViewer = document.getElementById('pdfViewer');
    pdfViewer.innerHTML = `
        <div class="pdf-placeholder">
            <i class="pdf-icon fas fa-book"></i>
            <h3>${bookTitle}</h3>
            <p>${bookAuthor}</p>
            <p>Arquivo: ${pdfFilename}</p>
            <p style="margin-top: 20px; opacity: 0.7;">
                Em uma implementação real, o PDF seria carregado aqui.<br>
                Por enquanto, use o botão de download.
            </p>
        </div>
    `;
    
    modal.style.display = 'block';
    
    // Adicionar classe para prevenir scroll do body
    document.body.classList.add('modal-open');
    
    showNotification(`Abrindo: ${bookTitle}`, 'info');
};

window.downloadBook = function(pdfFilename) {
    console.log(`📥 Iniciando download: ${pdfFilename}`);
    
    // Simular download
    const bookCard = document.querySelector(`[onclick*="${pdfFilename}"]`).closest('.book-card');
    const bookTitle = bookCard.querySelector('.book-title').textContent;
    
    // Em uma implementação real, faria o download do arquivo
    // Por enquanto, mostra uma mensagem
    showNotification(`Download iniciado: ${bookTitle}`, 'success');
    
    // Simular tempo de download
    setTimeout(() => {
        showNotification(`Download concluído: ${bookTitle}`, 'success');
    }, 2000);
};

window.closePdfModal = function() {
    const modal = document.getElementById('pdfModal');
    modal.style.display = 'none';
    
    // Remover classe para restaurar scroll do body
    document.body.classList.remove('modal-open');
    
    console.log('📕 Modal fechado');
};

window.downloadPdf = function() {
    if (libraryState.currentPdf) {
        downloadBook(libraryState.currentPdf);
    }
};

window.printPdf = function() {
    console.log('🖨️ Imprimindo PDF...');
    
    // Em uma implementação real, abriria o diálogo de impressão
    // Por enquanto, mostra uma mensagem
    showNotification('Preparando para impressão...', 'info');
    
    setTimeout(() => {
        showNotification('Use Ctrl+P para imprimir a página', 'info');
    }, 1000);
};

// ===== SISTEMA DE NOTIFICAÇÕES =====
function showNotification(message, type = 'info') {
    // Remover notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon ${getNotificationIcon(type)}"></i>
            <span class="notification-text">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'fas fa-check-circle',
        'error': 'fas fa-exclamation-circle',
        'warning': 'fas fa-exclamation-triangle',
        'info': 'fas fa-info-circle'
    };
    return icons[type] || 'fas fa-info-circle';
}

// ===== OTIMIZAÇÕES DE PERFORMANCE =====
// Preload de imagens do header
function preloadHeaderImages() {
    const images = [
        'logo-governo-do-estado-sp.png',
        'centro-paula-souza-logo.svg',
        'Etec.png'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Iniciar preload quando a página carregar
window.addEventListener('load', preloadHeaderImages);
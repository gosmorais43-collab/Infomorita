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

// ===== DADOS DOS PROFESSORES =====
const professores = [
    {nome: "ADRIANO OLIVEIRA BARBOSA", email: "", site: "", lattes: ""},
    {nome: "ADRIANO OLIVEIRA COTA", email: "", site: "", lattes: ""},
    {nome: "ADRIANO RESENDE DO NASCIMENTO", email: "adriano.nascimento16@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "ADRIANO SANTOS CERQUEIRA", email: "ascpuc@gmail.com", site: "", lattes: ""},
    {nome: "AGNALDO MARQUES CRUZ", email: "profagnaldologistica@hotmail.com", site: "", lattes: ""},
    {nome: "AIRTON CRUZ SILVA", email: "airton.silva01@etec.sp.gov.br", site: "", lattes: "http://lattes.cnpq.br/3420888237546567"},
    {nome: "ALESSANDRA SOUSA DA SILVA", email: "", site: "", lattes: ""},
    {nome: "ALESSANDRA SOUSA DA SILVA", email: "", site: "", lattes: ""},
    {nome: "ALEX SANDRO SANTOS SILVA", email: "", site: "", lattes: ""},
    {nome: "ALEXANDRE ALVES SIMAO", email: "alexandre.simao3@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "ALIDA TEREZINHA DE FARIAS", email: "atfarias0812@gmail.com", site: "", lattes: ""},
    {nome: "ALLAN ARAUJO COELHO", email: "", site: "", lattes: ""},
    {nome: "ALMIR SOARES DA SILVA", email: "", site: "", lattes: ""},
    {nome: "AMANDA APARECIDA PUPPIM", email: "", site: "", lattes: ""},
    {nome: "ANA CASSIA DOS SANTOS HAYASHI", email: "anacassiahayashi@gmail.com", site: "", lattes: ""},
    {nome: "ANA LUCIA CALACA", email: "regina.dias6@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "ANA LUCIA CALACA", email: "", site: "", lattes: ""},
    {nome: "ANDRE DE LUCAS OLIVERO", email: "", site: "", lattes: ""},
    {nome: "ANDRE LOPES LOULA", email: "", site: "", lattes: ""},
    {nome: "ANDREIA REIMBERG FREITAS", email: "", site: "", lattes: ""},
    {nome: "ANDREZA CAPIOTTO CAVOLI", email: "", site: "", lattes: ""},
    {nome: "ANGELA MARIA DA PÁSCOA CAMPOS MADRINI", email: "", site: "", lattes: ""},
    {nome: "ANIZIO DOS SANTOS", email: "", site: "servdata.cnt.br", lattes: ""},
    {nome: "ANTONIO CARLOS AUGUSTO MARINHO", email: "", site: "", lattes: ""},
    {nome: "ANTONIO CARLOS MOTA", email: "", site: "", lattes: ""},
    {nome: "ANTONIO CARLOS ROCHA DOS SANTOS", email: "", site: "", lattes: ""},
    {nome: "ARAQUEM BRUNO LOPES FERNANDES", email: "", site: "", lattes: ""},
    {nome: "ARINDA MARIA DA ROCHA", email: "arindarocha@hotmail.com", site: "", lattes: ""},
    {nome: "ARLETE NUNES DA SILVA", email: "", site: "", lattes: ""},
    {nome: "BENTO ALVES CERQUEIRA CESAR FILHO", email: "bento.cesar@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "BRUNA SOARES DE SOUZA", email: "", site: "", lattes: ""},
    {nome: "BRUNO PEREIRA DA SILVA", email: "", site: "", lattes: ""},
    {nome: "CAMILA DUARTE BALDINI", email: "camila.baldini01@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "CAMILO CORDEIRO PEDRA", email: "", site: "", lattes: ""},
    {nome: "CHRISTIAN FERREIRA DE OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "CINTIA MARIA DE OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "CLÉBER PEREIRA CALÇA", email: "", site: "", lattes: ""},
    {nome: "CRISOGONO ANTONIO MARTINS", email: "crisomartins@hotmail.com", site: "", lattes: ""},
    {nome: "CRISTIANE FURLAN", email: "cristiane.furlan@etec.sp.gov.br", site: "", lattes: "http://lattes.cnpq.br/2962985541949900"},
    {nome: "CRISTIANE SANCHEZ MACEDO DE SOUZA", email: "cristiane.souza114@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "DANIEL MARCOLINO", email: "profdanhiel@etectm.com", site: "", lattes: ""},
    {nome: "DANIELLA BARBOSA BUTTLER", email: "", site: "", lattes: ""},
    {nome: "DANILLO MARCHESANO RAMOS ALVES", email: "danillo.marchesano@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "DARIO CORTEZ PARE", email: "dario.pare01@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "DENER EVANGELISTA DA CRUZ", email: "", site: "", lattes: ""},
    {nome: "DENILSON SERRA RODRIGUES DA ROCHA", email: "", site: "", lattes: ""},
    {nome: "DENISE VILELA SANTUCCI", email: "", site: "", lattes: ""},
    {nome: "DIMAS PEDROSO NETO", email: "", site: "", lattes: ""},
    {nome: "EDISON KANASHIRO", email: "edison.kanashiro01@etec.sp.gov.br", site: "-x-", lattes: "-x-"},
    {nome: "EDSON DE OLIVEIRA", email: "edsondeoliveira64@homail.com", site: "", lattes: ""},
    {nome: "EDSON JOSE RODRIGUES", email: "edson.rodrigues23@etec.sp.gov.br", site: "www.etectm.com", lattes: ""},
    {nome: "EDUARDO ARMANI", email: "professoreduardoetec@gmail.com", site: "", lattes: ""},
    {nome: "EDUARDO AUGUSTO PASCOAL", email: "", site: "", lattes: ""},
    {nome: "EDUARDO DE SOUZA SANTOS", email: "", site: "", lattes: ""},
    {nome: "EGLE MENDES MARTINS", email: "", site: "", lattes: ""},
    {nome: "ELENICE DA SILVA", email: "elenice.silva3@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "ELIANA XAVIER DE OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "ELIANE APARECIDA RODRIGUES SILVA", email: "", site: "", lattes: ""},
    {nome: "ELISABETH TOLEDO DA SILVA", email: "elisabeth.silva12@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "ELVIS RODRIGO MARQUES", email: "", site: "", lattes: ""},
    {nome: "EMILIO MENDES DOS REIS", email: "", site: "", lattes: ""},
    {nome: "ERCILIA DORTH SILVEIRA", email: "", site: "", lattes: ""},
    {nome: "ERNESTO AUGUSTO MOURA", email: "", site: "2731379541570370", lattes: ""},
    {nome: "EUCLIDES OLIVEIRA DOS SANTOS", email: "euclides.santos@etec.sp.gov.br", site: "euclides.oliveira2012@bol.com.br", lattes: "euclides.oliveira2012@bol.com.br"},
    {nome: "EUDES CRISTINO DE FRANCA", email: "eudes.crisfranca@gmail.com.br", site: "w", lattes: "w"},
    {nome: "FABIANA ESTELA DA SILVA YAMANA", email: "fabiana.yamana@etec.sp.gov.br", site: "", lattes: "http://lattes.cnpq.br/2985081754107470"},
    {nome: "FABIOLA DE TORRES SANTOS", email: "", site: "", lattes: ""},
    {nome: "FELIPE CORDEIRO FRANCISCO", email: "", site: "", lattes: ""},
    {nome: "FELIPE JOSE HENRIQUE DOS SANTOS", email: "", site: "", lattes: ""},
    {nome: "FERNANDO ALMEIDA OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "FLANY TOLEDO", email: "", site: "", lattes: ""},
    {nome: "FLAVIA CHRISTINA ANDRADE GRIMM", email: "", site: "", lattes: ""},
    {nome: "FLAVIA REGINA DE MELO OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "FLAVIO FERREIRA BENTO", email: "flavio.bento3@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "GABRIELA MOURA DA SILVEIRA", email: "gabriela.silveira36@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "GERALDO LUIS ANTUNES LINS", email: "", site: "", lattes: ""},
    {nome: "GILMAR CARLOS DE CAMPOS", email: "", site: "", lattes: ""},
    {nome: "GLAUCIA DE ANDRADE DORIA", email: "", site: "", lattes: ""},
    {nome: "GUILHERME KENJI YAMAMOTO", email: "guilherme.yamamoto3@etec.sp.gov.br", site: "http://superkinji.wix.com/prof-guilherme#!eco/c1v2", lattes: "http://buscatextual.cnpq.br/buscatextual/visualizacv.do?id=k4602142u2"},
    {nome: "HERMAN SCHNABEL FRAGOSO", email: "", site: "", lattes: ""},
    {nome: "HERODES BESERRA CAVALCANTI", email: "", site: "", lattes: ""},
    {nome: "IGOR IVANOWSKY CALMON NOGUEIRA DA GAMA", email: "", site: "", lattes: ""},
    {nome: "ISABEL GUIMARAES VIEIRA DE SOUZA", email: "", site: "", lattes: ""},
    {nome: "ITALO DE MENEZES LESSA", email: "italo.lessa01@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "IVANIA SCHUMACKER", email: "ivania.schumacker01@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "JANDER TEMISTOCLES DE OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "JAQUELINI RIBEIRO DIAS", email: "", site: "", lattes: ""},
    {nome: "JOAO BALON", email: "joaobalon_professor@msn.com", site: "", lattes: ""},
    {nome: "JOAO DIAS SIQUEIRA JUNIOR", email: "joao.siqueira50@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "JOAO LOPES DA SILVA NETO", email: "joao.silva1078@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "JOAO SANCHEZ", email: "joao.sanchez.professor@gmail.com", site: "", lattes: ""},
    {nome: "JONAS SOARES FILHO", email: "", site: "", lattes: ""},
    {nome: "JOSE ANTONIO RIBEIRO JUNIOR", email: "jose.ribeiro165@etec.sp.gov.br", site: "", lattes: "http://lattes.cnpq.br/2688353828458154"},
    {nome: "JOSE APARECIDO DE SOUZA", email: "jose.souza251@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "JOSE AUGUSTO RODRIGUES", email: "", site: "", lattes: ""},
    {nome: "JOSE CURIACOS NETO", email: "curiacosmarketing@hotmail.com", site: "", lattes: ""},
    {nome: "JOSE MARCELO DA SILVA", email: "", site: "", lattes: ""},
    {nome: "JOSE ROBERTO DE AQUINO", email: "", site: "", lattes: ""},
    {nome: "JOSE SALO GANDELMAN", email: "", site: "", lattes: ""},
    {nome: "JULIAN ANTHONY MURRAY CARRYL", email: "juliancarryl@gmail.com", site: "", lattes: ""},
    {nome: "JULIANA CARLA CUNHA PEREIRA", email: "juliana.carla.cunha@gmail.com", site: "", lattes: "http:lattes.cnpq.br/3404464122186258"},
    {nome: "JULIO LANDUCCI DE DEUS", email: "", site: "", lattes: ""},
    {nome: "KAREN AKEMI SAKUYAMA", email: "karen.sakuyama@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "KARINA GRACIELA SOARES", email: "", site: "", lattes: ""},
    {nome: "KAROL NUNES NASCIMENTO", email: "", site: "", lattes: ""},
    {nome: "KATIA DA CONCEICAO RIBEIRO", email: "katia.adm30@gmail.com", site: "", lattes: "https://wwws.cnpq.br/cvlattesweb/pkg_menu.menu?f_cod=7b0eb550c475b0468d616b9650e319fb"},
    {nome: "KELLY DIAS OLIMPIO", email: "", site: "", lattes: ""},
    {nome: "LAURELENA CORA MARTINS", email: "", site: "", lattes: ""},
    {nome: "LEONARDO GUEDES FERREIRA", email: "", site: "", lattes: ""},
    {nome: "LETICIA ZAMENGO DO NASCIMENTO", email: "leticiazamengo@hotmail.com", site: "", lattes: ""},
    {nome: "LUCIANA DE SOUZA SILVA", email: "", site: "", lattes: ""},
    {nome: "LUCIO TADEU COSTABILE", email: "", site: "", lattes: ""},
    {nome: "LUIS FERNANDO DA SILVA JUNIOR", email: "", site: "", lattes: ""},
    {nome: "LUIZ ANTONIO DA CRUZ JUNIOR", email: "luiz.cruz29@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "LUIZ CARLOS ALONSO LOZANO", email: "", site: "", lattes: ""},
    {nome: "LUIZ CARLOS DE FREITAS", email: "lcfreitas2011@terra.com.br", site: "", lattes: ""},
    {nome: "MARCELIANA MENDES DOS REIS", email: "", site: "", lattes: ""},
    {nome: "MARCELLO PAULA CARVALHO", email: "marcello.meta@hotmail.com", site: "", lattes: ""},
    {nome: "MARCELLO SCARPEL CONTINI", email: "", site: "", lattes: ""},
    {nome: "MARCELO COELHO DE SOUZA", email: "", site: "", lattes: ""},
    {nome: "MARCELO DE RICO ELEODORO", email: "marcelo.eleodoro3@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "MARCO ANTONIO DA SILVA", email: "", site: "", lattes: ""},
    {nome: "MARCOS AUGUSTO PEREIRA DA SILVA", email: "profmarcosaugustops@gmail.com", site: "", lattes: "http://lattes.cnpq.br/1264973102433072"},
    {nome: "MARCOS JOSE DA SILVA", email: "", site: "", lattes: ""},
    {nome: "MARCOS LIMA DE OLIVEIRA", email: "marcos.oliveira146@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "MARIA ALICE OLIVA DE OLIVEIRA", email: "o mesmo", site: "", lattes: ""},
    {nome: "MARIA CRISTINA GAMA BONINI", email: "prof.mariacristina.etec@gmail.com", site: "", lattes: ""},
    {nome: "MARIA HELENA RIBEIRO SILVA", email: "mribeirohs@yahoo.com.br", site: "", lattes: ""},
    {nome: "MARLICE GOMES AMARANTE", email: "marlice.amarante@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "NATALIA DE MENEZES LESSA", email: "profnatalialessa@gmail.com", site: "", lattes: ""},
    {nome: "NATHALIA BARROS MESQUITA MONTAGNER", email: "", site: "", lattes: ""},
    {nome: "OSSIMAR MENDES TINEL", email: "", site: "", lattes: ""},
    {nome: "PATRICIA GUIMARAES DE SOUZA", email: "", site: "", lattes: ""},
    {nome: "PAULO CESAR OLIVEIRA GAMA", email: "prof.gama.paulo@gmail.com", site: "", lattes: ""},
    {nome: "PAULO FERNANDES PANTALEAO", email: "", site: "", lattes: ""},
    {nome: "PAULO HENRIQUE DA SILVA", email: "paulohtst@outlook.com", site: "", lattes: ""},
    {nome: "PAULO HENRIQUE DOS SANTOS", email: "", site: "", lattes: ""},
    {nome: "PAULO MARCOS NUNES CAMARGO", email: "paulo.camargo37", site: "", lattes: ""},
    {nome: "PEDRO MAICO CADORNA DE SOUSA", email: "", site: "", lattes: ""},
    {nome: "RAQUEL CATARINA ALVES LANDIM", email: "", site: "", lattes: ""},
    {nome: "RAQUEL SCHNOELLER DE TOLEDO", email: "", site: "", lattes: ""},
    {nome: "REGINA HELENA DIAS GATTI", email: "", site: "", lattes: ""},
    {nome: "REGINA PEREIRA GARCIA", email: "", site: "", lattes: ""},
    {nome: "REGINALDO DOS SANTOS", email: "", site: "", lattes: ""},
    {nome: "REINALDO DA SILVA SANTOS", email: "reinaudo@gmail.com", site: "", lattes: ""},
    {nome: "RENAN AIROSA MACHADO DE AZEVEDO", email: "renan.mack@gmail.com", site: "", lattes: ""},
    {nome: "RENATA DE CAMPOS GARCIA", email: "", site: "", lattes: ""},
    {nome: "RENATA SARAIVA CORREA DE SOUZA", email: "", site: "", lattes: ""},
    {nome: "RENATO CZARNOTTA", email: "", site: "", lattes: ""},
    {nome: "RENATO HENRIQUE DA LUZ", email: "", site: "", lattes: ""},
    {nome: "RICARDO DANIEL ALVES LOPES", email: "", site: "", lattes: ""},
    {nome: "RICARDO HERRERO MARTINS DE CARVALHO", email: "", site: "", lattes: ""},
    {nome: "RICARDO SANTIN", email: "", site: "", lattes: ""},
    {nome: "RODRIGO ANTUNES", email: "", site: "", lattes: ""},
    {nome: "ROGERIO BARBOSA DA SILVA", email: "GERAO_GERAO@HOTMAIL.COM", site: "", lattes: ""},
    {nome: "ROMILDO DE CAMPOS PARADELO JUNIOR", email: "", site: "", lattes: ""},
    {nome: "ROSA DE SOUZA OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "ROSANE MARGARITELLI MOREIRA", email: "", site: "", lattes: ""},
    {nome: "RUBENS DE OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "RUDIMAR LUIZ DE OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "RUTE AMADO DE MOURA", email: "", site: "", lattes: ""},
    {nome: "SAMUEL DE ALMEIDA RIBEIRO", email: "samuel.ribeiro33@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "SANDRA HELENA DA SILVA DE SANTIS", email: "", site: "", lattes: ""},
    {nome: "SANDRA RIBEIRO COSTA DA SILVA", email: "", site: "", lattes: ""},
    {nome: "SANDRO MARTINS VARGAS", email: "", site: "", lattes: ""},
    {nome: "SERGIO TAVARES", email: "sergio.tavares@etec.sp.gov.br", site: "https://sites.google.com/site/tavaresst/", lattes: "http://lattes.cnpq.br/2406666178413864"},
    {nome: "SHAIENE DE CARVALHO SILVA", email: "", site: "", lattes: ""},
    {nome: "SILVIA CIRLENE PULTRINI", email: "", site: "", lattes: ""},
    {nome: "SILVIA HELENA DE ARAUJO BUENO", email: "", site: "", lattes: ""},
    {nome: "SOLANGE CASELLA ALBUQUERQUE", email: "solange.albuquerque5@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "TADEU SILVESTRE DA SILVA", email: "", site: "", lattes: ""},
    {nome: "TANIA SAYURI ODA SANTANA", email: "tania.santana6@etec.sp.gov.br", site: "www.etectm.com", lattes: ""},
    {nome: "TARCISIO OLIVEIRA VASCONCELOS", email: "", site: "", lattes: ""},
    {nome: "TATIANA DOS SANTOS", email: "thati_ef@yahoo.com.br", site: "", lattes: ""},
    {nome: "TATIANE RUIZ FALCONI", email: "", site: "", lattes: ""},
    {nome: "THALES BIANCHI TOLEDO", email: "", site: "", lattes: ""},
    {nome: "THALITA ALMEIDA MARTINS PESSOA", email: "thalita_tau@hotmail.com", site: "", lattes: ""},
    {nome: "THIAGO MARCELO DE OLIVEIRA", email: "", site: "", lattes: ""},
    {nome: "THIAGO TEIXEIRA", email: "thiago.educ@hotmail.com", site: "www.facebook.com/profthiagoteixeira", lattes: "http://lattes.cnpq.br/8064426378547758"},
    {nome: "TIZIANO GAVIOLI", email: "tiziano.gavioli01@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "VALDECI PEREIRA DE ALMEIDA", email: "vpaphk@hotmail.com", site: "", lattes: ""},
    {nome: "VALDOMIRO GONÇALVES CERQUEIRA", email: "valdomirocerqueira8@gmail.com", site: "", lattes: ""},
    {nome: "VALERIA PROFITTE", email: "valeprofit@msn.com", site: "", lattes: ""},
    {nome: "VANDERLENA ABREU LIMA", email: "vanderlena.lima@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "VANUSKA MENDES DOS REIS", email: "", site: "", lattes: ""},
    {nome: "VERA LUCIA PINTO", email: "veralucia.pinzon.pinto@gmail.com", site: "", lattes: ""},
    {nome: "VERA LUCIA SANTOS SILVA", email: "vera.silva46@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "VERUSKA MESQUITA DE SOUSA MORAZOTTI", email: "", site: "", lattes: ""},
    {nome: "VILMAR IDELFONSO DE OLIVEIRA", email: "vilmar.oliveira2@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "VINICIUS DE LIRA TEIXEIRA", email: "", site: "", lattes: ""},
    {nome: "WALDICE CAROLINA DA SILVA", email: "waldice.silva01@etec.sp.gov.br", site: "", lattes: ""},
    {nome: "WALTER JOSE SILVA", email: "", site: "", lattes: ""},
    {nome: "WENDER VANDO ASSIS PEREIRA", email: "", site: "", lattes: ""},
    {nome: "WILSON MITIHARU SHIBATA", email: "", site: "", lattes: ""},
    {nome: "WILTON CAMPOS MARCELINO", email: "", site: "", lattes: ""},
    {nome: "ZELIA MARIA NOGUEIRA BRITSC", email: "", site: "", lattes: ""}
];

// ===== INICIALIZAÇÃO DA PÁGINA =====
function initPage() {
    console.log('👨‍🏫 Inicializando página de professores...');
    
    // Preencher a tabela com os dados
    const tableBody = document.getElementById('teacherTableBody');
    
    professores.forEach(professor => {
        const row = document.createElement('tr');
        
        // Formatar email
        let emailHTML = professor.email ? 
            `<a href="mailto:${professor.email}" class="email-link">${professor.email}</a>` : 
            '<span class="text-secondary">-</span>';
        
        // Formatar site
        let siteHTML = professor.site ? 
            (professor.site.startsWith('http') ? 
                `<a href="${professor.site}" target="_blank" class="external-link"><i class="fas fa-external-link-alt"></i> Site</a>` : 
                `<span>${professor.site}</span>`) : 
            '<span class="text-secondary">-</span>';
        
        // Formatar Lattes
        let lattesHTML = professor.lattes ? 
            (professor.lattes.startsWith('http') ? 
                `<a href="${professor.lattes}" target="_blank" class="external-link"><i class="fas fa-graduation-cap"></i> Lattes</a>` : 
                `<span>${professor.lattes}</span>`) : 
            '<span class="text-secondary">-</span>';
        
        row.innerHTML = `
            <td><strong>${professor.nome}</strong></td>
            <td>${emailHTML}</td>
            <td>${siteHTML}</td>
            <td>${lattesHTML}</td>
        `;
        
        tableBody.appendChild(row);
    });
    
    // Implementar busca
    const searchInput = document.getElementById('searchInput');
    const noResults = document.getElementById('noResults');
    
    searchInput.addEventListener('input', function() {
        const searchText = this.value.toLowerCase();
        const rows = tableBody.getElementsByTagName('tr');
        let found = false;
        
        for (let row of rows) {
            const name = row.cells[0].textContent.toLowerCase();
            if (name.includes(searchText)) {
                row.style.display = '';
                found = true;
            } else {
                row.style.display = 'none';
            }
        }
        
        noResults.style.display = found ? 'none' : 'flex';
    });
}

// ===== FUNÇÃO DE NOTIFICAÇÃO =====
function showNotification(message, type = 'info') {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="notification-icon ${getNotificationIcon(type)}"></i>
            <span class="notification-text">${message}</span>
        </div>
    `;
    
    // Estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: var(--border-radius);
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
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

function getNotificationColor(type) {
    const colors = {
        'success': 'var(--cps-verde)',
        'error': 'var(--cps-vermelho)',
        'warning': 'var(--cps-laranja)',
        'info': 'var(--cps-azul-claro)'
    };
    return colors[type] || 'var(--cps-azul-claro)';
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 DOM Carregado - Iniciando sistemas...');
    
    // Inicializar o header
    initializeZoomControls();
    initializeSocialLinks();
    
    // Depois inicializar a página
    initPage();
    
    console.log('✅ Todos os sistemas inicializados!');
});
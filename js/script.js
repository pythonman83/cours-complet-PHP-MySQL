// =============================
// 📋 COPIE DU CODE
// =============================
document.querySelectorAll('pre').forEach(codeBlock => {
    codeBlock.style.position = 'relative';
    codeBlock.style.cursor = 'default';
    
    codeBlock.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;
        
        if (clickX > rect.width - 150 && clickY < 60) {
            e.preventDefault();
            e.stopPropagation();
            
            const codeElement = this.querySelector('code');
            if (codeElement) {
                const codeText = codeElement.innerText || codeElement.textContent;
                
                navigator.clipboard.writeText(codeText).then(() => {
                    this.classList.add('copied');
                    this.style.transform = 'scale(1.01)';
                    this.style.boxShadow = '0 15px 50px rgba(16, 185, 129, 0.4)';
                    
                    setTimeout(() => {
                        this.classList.remove('copied');
                        this.style.transform = '';
                        this.style.boxShadow = '';
                    }, 2000);
                }).catch(err => {
                    console.error('Erreur copie:', err);
                });
            }
        }
    });
    
    codeBlock.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        if (mouseX > rect.width - 150 && mouseY < 60) {
            this.style.cursor = 'pointer';
        } else {
            this.style.cursor = 'default';
        }
    });
});

// =============================
// 🎢 ANIMATION DE RETOUR EN HAUT
// =============================
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", () => {
    const scrollStep = -window.scrollY / (500 / 15);
    const scrollInterval = setInterval(() => {
        if (window.scrollY !== 0) {
            window.scrollBy(0, scrollStep);
        } else {
            clearInterval(scrollInterval);
        }
    }, 15);
});

// =============================
// ⚡ BOUTON RETOUR HAUT FOOTER
// =============================
const footerScrollBtn = document.getElementById("footerScrollBtn");
if (footerScrollBtn) {
    footerScrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// =============================
// 🕒 HORLOGE EN TEMPS RÉEL
// =============================
function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    };
    const formattedDate = now.toLocaleDateString("fr-FR", options);
    const datetimeElement = document.getElementById("datetime");
    if (datetimeElement) {
        datetimeElement.textContent = formattedDate;
    }
}

setInterval(updateDateTime, 1000);
updateDateTime();

// =============================
// 📄 SMOOTH SCROLL NAVIGATION
// =============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// =============================
// 📄 TÉLÉCHARGEMENT PDF AVEC FOND VERT THÉMATIQUE
// =============================
const downloadPdfBtn = document.getElementById('downloadPdfBtn');

downloadPdfBtn.addEventListener('click', async function() {
    // Désactiver le bouton pendant la génération
    downloadPdfBtn.classList.add('generating');
    downloadPdfBtn.innerHTML = '<span>⏳</span><span>Génération du PDF...</span>';
    downloadPdfBtn.disabled = true;

    try {
        // Sélectionner le contenu à exporter
        const element = document.getElementById('pdfContent');

        // 🎨 Appliquer un fond vert clair inspiré du thème GreenCart
        element.classList.add('pdf-green-bg');

        // Configuration html2pdf pour un rendu optimal avec marges réduites
        const opt = {
            margin: [8, 3, 8, 3],
            filename: 'Cours_PHP_PDO_MySQL_Gestion_des_stocks.pdf',
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { 
                scale: 2,
                useCORS: true,
                logging: false,
                letterRendering: true,
                scrollY: 0,
                scrollX: 0,
                windowWidth: 1690
            },
            jsPDF: { 
                unit: 'mm', 
                format: 'a4', 
                orientation: 'portrait',
                compress: true
            },
            pagebreak: { 
                mode: ['avoid-all', 'css', 'legacy'],
                before: '.page-break-before',
                after: '.page-break-after',
                avoid: ['pre', 'code', '.note', '.warning', '.success', '.step']
            }
        };

        // Générer le PDF
        await html2pdf().set(opt).from(element).save();

        // ♻️ Retirer le fond vert après génération pour revenir au thème normal
        element.classList.remove('pdf-green-bg');

        // Message de succès
        setTimeout(() => {
            downloadPdfBtn.classList.remove('generating');
            downloadPdfBtn.innerHTML = '<span>✅</span><span>PDF Téléchargé !</span>';
            
            setTimeout(() => {
                downloadPdfBtn.innerHTML = '<span>📄</span><span>Télécharger en PDF</span>';
                downloadPdfBtn.disabled = false;
            }, 2000);
        }, 500);

    } catch (error) {
        console.error('Erreur lors de la génération du PDF:', error);
        
        downloadPdfBtn.classList.remove('generating');
        downloadPdfBtn.innerHTML = '<span>❌</span><span>Erreur PDF</span>';
        
        setTimeout(() => {
            downloadPdfBtn.innerHTML = '<span>📄</span><span>Télécharger en PDF</span>';
            downloadPdfBtn.disabled = false;
        }, 3000);
    }
});

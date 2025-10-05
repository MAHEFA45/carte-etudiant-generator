document.addEventListener('DOMContentLoaded', () => {
    // Maka ireo singa HTML rehetra ilaina
    const studentNameInput = document.getElementById('student-name');
    const studentIdInput = document.getElementById('student-id');
    const dobInput = document.getElementById('dob');
    const validityInput = document.getElementById('validity');
    const branchInput = document.getElementById('branch');
    const photoUpload = document.getElementById('photo-upload');
    const signatureUpload = document.getElementById('signature-upload');
    const templateUpload = document.getElementById('template-upload');
    const downloadBtn = document.getElementById('download-btn');
    const resetBtn = document.getElementById('reset-btn');
    
    const idCard = document.getElementById('id-card');
    const fileNameDisplay = document.getElementById('file-name');
    const signatureFileNameDisplay = document.getElementById('signature-file-name');
    const templateFileNameDisplay = document.getElementById('template-file-name');
    const notification = document.getElementById('notification');
    
    const backgroundImage = document.getElementById('background-image');
    const templatePreview = document.getElementById('template-preview');

    const cardName = document.getElementById('card-name');
    const cardId = document.getElementById('card-id');
    const cardDob = document.getElementById('card-dob');
    const cardValidity = document.getElementById('card-validity');
    const cardBranch = document.getElementById('card-branch');
    
    const photoPreview = document.getElementById('photo-preview');
    const photoPreviewThumb = document.getElementById('photo-preview-thumb');
    const photoText = document.getElementById('photo-text');
    
    const signaturePreview = document.getElementById('signature-preview');
    const signaturePreviewThumb = document.getElementById('signature-preview-thumb');

    // Asa kely hampisehoana hafatra
    function showMessage(message, type = 'error') {
        notification.textContent = message;
        notification.className = `notification show ${type}`;
        setTimeout(() => {
            notification.className = 'notification';
        }, 4000);
    }

    // Mampifandray ny zavatra soratana amin'ny karatra
    function setupInputListeners() {
        studentNameInput.addEventListener('input', () => cardName.textContent = studentNameInput.value || 'John Doe');
        studentIdInput.addEventListener('input', () => cardId.textContent = studentIdInput.value || 'UAF-XXXX');
        dobInput.addEventListener('input', () => {
            if (dobInput.value) {
                const [year, month, day] = dobInput.value.split('-');
                cardDob.textContent = `${day}/${month}/${year}`;
            } else {
                cardDob.textContent = 'DD/MM/YYYY';
            }
        });
        branchInput.addEventListener('input', () => cardBranch.textContent = branchInput.value || 'Computer Science');
        validityInput.addEventListener('input', () => cardValidity.textContent = validityInput.value || 'MM/YYYY');
    }

    // Mikarakara ny sary (photo)
    photoUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                photoPreview.src = e.target.result;
                photoPreviewThumb.src = e.target.result;
                photoPreview.classList.remove('hidden');
                photoPreviewThumb.classList.remove('hidden');
                photoText.classList.add('hidden');
            };
            reader.readAsDataURL(file);
            fileNameDisplay.textContent = file.name;
        }
    });

    // Mikarakara ny sonia (signature)
    signatureUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx.drawImage(img, 0, 0);
                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                    const data = imageData.data;
                    for (let i = 0; i < data.length; i += 4) {
                        const r = data[i], g = data[i+1], b = data[i+2];
                        // Raha fotsy ny pixel (background)
                        if (r > 200 && g > 200 && b > 200) {
                            data[i + 3] = 0; // Ataovy mangarahara
                        } else {
                        // Raha tsy fotsy (ilay sonia), ataovy fotsy
                            data[i] = 255;
                            data[i+1] = 255;
                            data[i+2] = 255;
                        }
                    }
                    ctx.putImageData(imageData, 0, 0);
                    const finalSignatureUrl = canvas.toDataURL('image/png');
                    signaturePreview.src = finalSignatureUrl;
                    signaturePreviewThumb.src = finalSignatureUrl;
                    signaturePreview.classList.remove('hidden');
                    signaturePreviewThumb.classList.remove('hidden');
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
            signatureFileNameDisplay.textContent = file.name;
        }
    });
    
    // Mikarakara ny template
    templateUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                backgroundImage.src = e.target.result;
                templatePreview.src = e.target.result;
            };
            reader.readAsDataURL(file);
            templateFileNameDisplay.textContent = file.name;
        }
    });

    // Asa famerenana amin'ny voalohany
    function resetAll() {
        studentNameInput.value = '';
        studentIdInput.value = '';
        dobInput.value = '';
        branchInput.value = '';
        validityInput.value = '';

        cardName.textContent = 'John Doe';
        cardId.textContent = 'UAF-XXXX';
        cardDob.textContent = 'DD/MM/YYYY';
        cardBranch.textContent = 'Computer Science';
        cardValidity.textContent = 'MM/YYYY';

        photoUpload.value = '';
        photoPreview.src = '';
        photoPreviewThumb.src = '';
        photoPreview.classList.add('hidden');
        photoPreviewThumb.classList.add('hidden');
        photoText.classList.remove('hidden');
        fileNameDisplay.textContent = 'Tsy mbola misy sary...';

        signatureUpload.value = '';
        signaturePreview.src = '';
        signaturePreviewThumb.src = '';
        signaturePreview.classList.add('hidden');
        signaturePreviewThumb.classList.add('hidden');
        signatureFileNameDisplay.textContent = 'Tsy mbola misy sonia...';
        
        templateUpload.value = '';
        backgroundImage.src = 'img/background.jpg';
        templatePreview.src = 'img/background.jpg';
        templateFileNameDisplay.textContent = 'Template ankehitriny';
        
        showMessage("Voafafa avokoa ny fampahalalana rehetra.", "success");
    }
    
    resetBtn.addEventListener('click', resetAll);

    // Fampidinana ny karatra
    downloadBtn.addEventListener('click', () => {
        showMessage("Fanomanana ny sary...", "success");
        const options = {
            scale: 3,
            useCORS: true,
            backgroundColor: null,
            imageTimeout: 15000,
        };

        html2canvas(idCard, options).then(canvas => {
            const studentIdentifier = studentIdInput.value || 'xxxx';
            
            // Fampidinana PNG
            const pngLink = document.createElement('a');
            pngLink.download = `student-card-${studentIdentifier}.png`;
            pngLink.href = canvas.toDataURL('image/png', 0.95);
            pngLink.click();

            // Fampidinana JPG
            const jpgLink = document.createElement('a');
            jpgLink.download = `student-card-${studentIdentifier}.jpg`;
            jpgLink.href = canvas.toDataURL('image/jpeg', 0.85); // Kalitao 85% mba ho maivana
            jpgLink.click();

            setTimeout(() => showMessage("Vita soa aman-tsara ny fampidinana (PNG & JPG)!", "success"), 500);
        }).catch(err => {
            console.error('Nisy olana ny fampidinana:', err);
            showMessage('Nisy olana. Jereo azafady ny console.');
        });
    });
    
    // Antsoina ireo asa ilaina
    setupInputListeners();
});


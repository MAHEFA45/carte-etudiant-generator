document.addEventListener('DOMContentLoaded', () => {
    // Get all necessary HTML elements
    const studentNameInput = document.getElementById('student-name');
    const studentIdInput = document.getElementById('student-id');
    const dobInput = document.getElementById('dob');
    const validityInput = document.getElementById('validity');
    const branchInput = document.getElementById('branch');
    const issueDateInput = document.getElementById('issue-date');
    const photoUpload = document.getElementById('photo-upload');
    const signatureUpload = document.getElementById('signature-upload');
    const templateUpload = document.getElementById('template-upload');
    const downloadBtn = document.getElementById('download-btn');
    const resetBtn = document.getElementById('reset-btn');
    
    const idCard = document.getElementById('id-card');
    const backgroundImage = document.getElementById('background-image');
    
    // File name displays
    const fileNameDisplay = document.getElementById('file-name');
    const signatureFileNameDisplay = document.getElementById('signature-file-name');
    const templateFileNameDisplay = document.getElementById('template-file-name');
    
    // Image previews in the form
    const photoPreviewForm = document.getElementById('photo-preview-form');
    const signaturePreviewForm = document.getElementById('signature-preview-form');
    const templatePreview = document.getElementById('template-preview');

    const notification = document.getElementById('notification');

    // Elements inside the card
    const cardName = document.getElementById('card-name');
    const cardId = document.getElementById('card-id');
    const cardDob = document.getElementById('card-dob');
    const cardValidity = document.getElementById('card-validity');
    const cardBranch = document.getElementById('card-branch');
    const cardIssueDate = document.getElementById('card-issue-date');
    const photoPreview = document.getElementById('photo-preview');
    const photoText = document.getElementById('photo-text');
    const signaturePreview = document.getElementById('signature-preview');
    
    const defaultTemplateSrc = 'img/background.jpg';

    // Function to show notifications
    function showMessage(message, type = 'error') {
        notification.textContent = message;
        notification.className = 'notification show';
        if (type === 'success') {
            notification.classList.add('success');
        }
        setTimeout(() => {
            notification.className = 'notification';
        }, 4000);
    }

    // Function to reset the form and card
    function resetAll() {
        // Reset input fields
        studentNameInput.value = '';
        studentIdInput.value = '';
        dobInput.value = '';
        branchInput.value = '';
        validityInput.value = '';
        issueDateInput.value = '';

        // Reset text on the card
        cardName.textContent = 'John Doe';
        cardId.textContent = 'UAF-XXXX';
        cardDob.textContent = 'DD/MM/YYYY';
        cardBranch.textContent = 'Computer Science';
        cardValidity.textContent = 'DD/MM/YYYY';
        cardIssueDate.textContent = 'DD/MM/YYYY';

        // Reset image uploads
        photoUpload.value = '';
        signatureUpload.value = '';
        templateUpload.value = '';
        
        photoPreview.src = '';
        photoPreview.classList.add('hidden');
        photoText.classList.remove('hidden');
        
        signaturePreview.src = '';
        signaturePreview.classList.add('hidden');

        backgroundImage.src = defaultTemplateSrc;
        
        // Reset previews and file names in the form
        photoPreviewForm.src = '';
        photoPreviewForm.classList.add('hidden');
        fileNameDisplay.textContent = 'No file selected...';
        
        signaturePreviewForm.src = '';
        signaturePreviewForm.classList.add('hidden');
        signatureFileNameDisplay.textContent = 'No signature selected...';
        
        templatePreview.src = '';
        templatePreview.classList.add('hidden');
        templateFileNameDisplay.textContent = 'Current Template';
    }

    resetBtn.addEventListener('click', resetAll);


    // Link input fields to the card display
    studentNameInput.addEventListener('input', () => cardName.textContent = studentNameInput.value || 'John Doe');
    studentIdInput.addEventListener('input', () => cardId.textContent = studentIdInput.value || 'UAF-XXXX');
    
    function formatDate(inputElement, cardElement) {
         if (inputElement.value) {
            const [year, month, day] = inputElement.value.split('-');
            cardElement.textContent = `${day}/${month}/${year}`;
        } else {
            cardElement.textContent = 'DD/MM/YYYY';
        }
    }

    dobInput.addEventListener('input', () => formatDate(dobInput, cardDob));
    issueDateInput.addEventListener('input', () => formatDate(issueDateInput, cardIssueDate));
    validityInput.addEventListener('input', () => formatDate(validityInput, cardValidity));
    
    branchInput.addEventListener('input', () => cardBranch.textContent = branchInput.value || 'Computer Science');


    // Handle student photo upload
    photoUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                photoPreview.src = e.target.result;
                photoPreview.classList.remove('hidden');
                photoText.classList.add('hidden');
                
                photoPreviewForm.src = e.target.result;
                photoPreviewForm.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
            fileNameDisplay.textContent = file.name;
        }
    });
    
    // Handle template change
    templateUpload.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                backgroundImage.src = e.target.result;
                templatePreview.src = e.target.result;
                templatePreview.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
            templateFileNameDisplay.textContent = file.name;
        }
    });


    // Handle signature upload and processing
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
                        // Remove white background
                        if (data[i] > 220 && data[i + 1] > 220 && data[i + 2] > 220) {
                            data[i + 3] = 0; // Make transparent
                        } else {
                        // Change signature color to white
                            data[i] = 255; 
                            data[i + 1] = 255; 
                            data[i + 2] = 255;
                        }
                    }
                    ctx.putImageData(imageData, 0, 0);
                    const processedSignatureUrl = canvas.toDataURL('image/png');
                    signaturePreview.src = processedSignatureUrl;
                    signaturePreview.classList.remove('hidden');

                    signaturePreviewForm.src = processedSignatureUrl;
                    signaturePreviewForm.classList.remove('hidden');
                };
                img.src = e.target.result;
            };
            reader.readAsDataURL(file);
            signatureFileNameDisplay.textContent = file.name;
        }
    });

    // Card Download functionality
    downloadBtn.addEventListener('click', () => {
        showMessage("Preparing download...", "success");
        
        const options = {
            scale: 2, 
            useCORS: true, 
            backgroundColor: null,
            logging: false, 
        };

        html2canvas(idCard, options).then(canvas => {
            const studentIdText = studentIdInput.value || 'card';

            // PNG Download
            const pngLink = document.createElement('a');
            pngLink.download = `student-card-${studentIdText}.png`;
            pngLink.href = canvas.toDataURL('image/png', 1.0);
            pngLink.click();
            pngLink.remove();

            // JPG Download
            setTimeout(() => {
                const jpgLink = document.createElement('a');
                jpgLink.download = `student-card-${studentIdText}.jpg`;
                jpgLink.href = canvas.toDataURL('image/jpeg', 0.85);
                jpgLink.click();
                jpgLink.remove();
            }, 100);

            setTimeout(() => showMessage("Download successful!", "success"), 500);

        }).catch(err => {
            console.error('Download Error:', err);
            showMessage('An error occurred. Please check the console for more details.');
        });
    });
});


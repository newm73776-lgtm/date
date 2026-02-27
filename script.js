// Urdu number converter
const urduNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

function toUrduNumber(num) {
    return num.toString().split('').map(d => urduNumbers[parseInt(d)]).join('');
}

// DOM Elements
const form = {
    islamicYear: document.getElementById('islamicYear'),
    islamicMonth: document.getElementById('islamicMonth'),
    islamicDate: document.getElementById('islamicDate'),
    desiYear: document.getElementById('desiYear'),
    desiMonth: document.getElementById('desiMonth'),
    desiDate: document.getElementById('desiDate'),
    englishYear: document.getElementById('englishYear'),
    englishMonth: document.getElementById('englishMonth'),
    englishDate: document.getElementById('englishDate'),
    dayName: document.getElementById('dayName')
};

const cert = {
    islamic: document.getElementById('certIslamicDate'),
    desi: document.getElementById('certDesiDate'),
    english: document.getElementById('certEnglishDate'),
    day: document.getElementById('certDay')
};

const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const certificate = document.getElementById('certificate');

// Update preview in real-time
function updatePreview() {
    // All in Arabic numerals (123 format)
    const islamicYear = form.islamicYear.value;
    const islamicDate = form.islamicDate.value;
    cert.islamic.textContent = `${islamicDate} ${form.islamicMonth.value} ${islamicYear}`;
    
    const desiYear = form.desiYear.value;
    const desiDate = form.desiDate.value;
    cert.desi.textContent = `${desiDate} ${form.desiMonth.value} ${desiYear}`;
    
    const englishYear = form.englishYear.value;
    const englishDate = form.englishDate.value;
    // Show month in Urdu as selected
    cert.english.textContent = `${englishDate} ${form.englishMonth.value} ${englishYear}`;
    
    cert.day.textContent = form.dayName.value;
}

// Set current date automatically
function setCurrentDate() {
    const today = new Date();
    const dayOfWeek = today.getDay();
    
    // Day names array (starting from Sunday)
    const dayNames = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];
    
    // Set English date
    const englishMonths = ['جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون', 'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'];
    form.englishDate.value = today.getDate();
    form.englishMonth.value = englishMonths[today.getMonth()];
    form.englishYear.value = today.getFullYear();
    
    // Set day name
    form.dayName.value = dayNames[dayOfWeek];
    
    // Calculate Islamic (Hijri) date - approximate
    // Islamic year is about 354 days, this is a rough approximation
    const hijriStart = new Date(622, 6, 16); // July 16, 622 CE
    const diffTime = today - hijriStart;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const hijriYear = Math.floor(diffDays / 354) + 1;
    const dayOfHijriYear = diffDays % 354;
    
    // Islamic months and their days
    const islamicMonths = ['محرم', 'صفر', 'ربیع الاول', 'ربیع الثانی', 'جمادی الاولی', 'جمادی الثانیہ', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذوالقعدہ', 'ذوالحجہ'];
    const islamicMonthDays = [30, 29, 30, 29, 30, 29, 30, 29, 30, 29, 30, 29];
    
    let islamicMonthIndex = 0;
    let islamicDay = dayOfHijriYear;
    for (let i = 0; i < 12; i++) {
        if (islamicDay <= islamicMonthDays[i]) {
            islamicMonthIndex = i;
            break;
        }
        islamicDay -= islamicMonthDays[i];
        islamicMonthIndex = i + 1;
    }
    if (islamicMonthIndex >= 12) islamicMonthIndex = 11;
    
    // Approximate Hijri year offset (manual adjustment for accuracy)
    const adjustedHijriYear = hijriYear + 1383; // Adjusting for calculation offset
    
    form.islamicDate.value = Math.max(1, Math.min(30, islamicDay));
    form.islamicMonth.value = islamicMonths[islamicMonthIndex];
    form.islamicYear.value = Math.max(1440, Math.min(1450, adjustedHijriYear));
    
    // Calculate Desi (Nanakshahi) date - approximate
    // Nanakshahi calendar starts March 14
    const nanakshahiStart = new Date(today.getFullYear(), 2, 14); // March 14
    let daysSinceStart = Math.floor((today - nanakshahiStart) / (1000 * 60 * 60 * 24));
    
    let desiYear = today.getFullYear() - 1469; // Nanakshahi epoch is 1469
    
    // If before March 14, use previous year
    if (daysSinceStart < 0) {
        desiYear--;
        daysSinceStart += 365;
        // Adjust for leap year
        const prevYear = today.getFullYear() - 1;
        if ((prevYear % 4 === 0 && prevYear % 100 !== 0) || prevYear % 400 === 0) {
            daysSinceStart++;
        }
    }
    
    const desiMonths = ['چیت', 'ویساکھ', 'جیٹھ', 'ہاڑھ', 'ساون', 'بھادوں', 'اسو', 'کاتک', 'مگھر', 'پوھ', 'ماگھ', 'پھاگن'];
    const desiMonthDays = [31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 30, 30];
    
    let desiMonthIndex = 0;
    let desiDay = daysSinceStart + 1;
    for (let i = 0; i < 12; i++) {
        if (desiDay <= desiMonthDays[i]) {
            desiMonthIndex = i;
            break;
        }
        desiDay -= desiMonthDays[i];
        desiMonthIndex = i + 1;
    }
    if (desiMonthIndex >= 12) desiMonthIndex = 11;
    
    form.desiDate.value = Math.max(1, Math.min(31, desiDay));
    form.desiMonth.value = desiMonths[desiMonthIndex];
    form.desiYear.value = Math.max(2075, Math.min(2085, desiYear));
    
    // Update preview
    updatePreview();
}

// Add event listeners to all inputs
Object.values(form).forEach(input => {
    input.addEventListener('change', updatePreview);
});

// Generate image
async function generateImage() {
    generateBtn.disabled = true;
    generateBtn.textContent = '⏳ Processing...';
    
    try {
        // Wait for fonts to load
        await document.fonts.ready;
        
        // Small delay to ensure rendering
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const canvas = await html2canvas(certificate, {
            scale: 3,
            useCORS: true,
            allowTaint: true,
            backgroundColor: null,
            logging: false,
            windowWidth: certificate.scrollWidth,
            windowHeight: certificate.scrollHeight
        });
        
        // Show download button
        downloadBtn.style.display = 'block';
        downloadBtn.onclick = () => downloadImage(canvas);
        
        // Visual feedback
        certificate.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            certificate.style.animation = '';
        }, 500);
        
    } catch (error) {
        console.error('Error generating image:', error);
        alert('Error generating image. Please try again.');
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = '🎨 تصویر بنائیں';
    }
}

// Download generated image
function downloadImage(canvas) {
    const link = document.createElement('a');
    const dayName = form.dayName.value;
    const desiDate = form.desiDate.value;
    const desiMonth = form.desiMonth.value;
    link.download = `Date_${dayName}_${desiDate}_${desiMonth}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
}

// Event listeners
generateBtn.addEventListener('click', generateImage);

// Initialize with current date
setCurrentDate();

// Add pulse animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.02); }
    }
`;
document.head.appendChild(style);

console.log('Date Generator initialized successfully!');

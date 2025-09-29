const datePicker = document.getElementById('date-picker');
const fetchButton = document.getElementById('fetch-button');
const apodContainer = document.getElementById('apod-container');
const mediaContainer = document.getElementById('media-container');
const apodTitle = document.getElementById('apod-title');
const apodDate = document.getElementById('apod-date');
const apodExplanation = document.getElementById('apod-explanation');
const errorMessage = document.getElementById('error-message');

datePicker.max = new Date().toISOString().split("T")[0];

fetchButton.addEventListener('click', () => {
    const selectedDate = datePicker.value;
    if (selectedDate) {
        fetchApodData(selectedDate);
    } else {
        errorMessage.textContent = 'Please select a date first.';
    }
});

async function fetchApodData(date) {
    const apiKey = 'tPsE7bxnklvTBd5vaYz1Pc25192UOypxaDFysrsU'; 
    const apiUrl = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;

    errorMessage.textContent = '';
    apodContainer.classList.add('hidden');

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error('Could not fetch data for the selected date. It might be a future date or an issue with the service.');
        }
        const data = await response.json();
        displayApodData(data);
    } catch (error) {
        errorMessage.textContent = error.message;
    }
}

function displayApodData(data) {
    apodTitle.textContent = data.title;
    apodDate.textContent = `Publication Date: ${data.date}`;
    apodExplanation.textContent = data.explanation;

    mediaContainer.innerHTML = '';

    if (data.media_type === 'image') {
        const img = document.createElement('img');
        img.src = data.url;
        img.alt = data.title;
        mediaContainer.appendChild(img);
    } else if (data.media_type === 'video') {
        const iframe = document.createElement('iframe');
        iframe.src = data.url;
        iframe.title = data.title;
        iframe.width = '560';
        iframe.height = '315';
        iframe.allow = 'encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        mediaContainer.appendChild(iframe);
    }

    apodContainer.classList.remove('hidden');
}
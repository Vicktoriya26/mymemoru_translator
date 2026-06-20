document.addEventListener('DOMContentLoaded', () => {
    const input = document.querySelector('#input');
    const translateBtn = document.querySelector('#translateBtn');
    const onput = document.querySelector('#onput');

    async function translateText() {
        const text = input.ariaValueMax.trim();

        if (text == ''){
            onput,innerHTML = "Будь ласка ввудіть текст"
            return
        }
        const safeText = encodeURIComponent(text);
        const email = 'vika@gmail.com'
        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;
        const response = await fetch(url);
        const data = await  response.json();

        console.log(data)
        onput.innerHTML = data.responseData.translateText
    }

    translateBtn.addEventListener('click', translateBtn)




});
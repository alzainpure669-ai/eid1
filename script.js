const startBtn = document.getElementById('startBtn');
const speechBubble = document.getElementById('speech-bubble');
const messageText = document.getElementById('message-text');
const jaw = document.getElementById('jaw');

// Checks if you put a name in the URL link
const urlParams = new URLSearchParams(window.location.search);
// If no name is provided, it calls them "يا غالي" (My precious/boss)
const guestName = urlParams.get('name') ? ` يا ${urlParams.get('name')}` : ' يا غالي';

// The funny Arabic script the sheep will "say"
const fullMessage = 'المهندس زين بيحب يقلكم كل عام وأنتو بألف خير وينعاد عليكم بالهنا يا رب! حبيت أبعت هالرسالة هلا وريّح ضميري، لأني غالباً رح فوت بغيبوبة نوم من بعد صلاة العيد ليوم السبت الجاي إن شاء الله. فإذا لزمكم مني شي، أنا حالياً برات التغطية وعم احتفل مع المخدة. ينعاد عليكم بالسرور والروقان.';

startBtn.addEventListener('click', () => {
    // 1. Hide the button so the user can see the sheep talk
    startBtn.classList.add('hidden');
    
    // 2. Pop up the speech bubble
    speechBubble.classList.remove('hidden');
    speechBubble.classList.add('visible');
    
    // 3. Make the jaw start flapping up and down
    jaw.classList.add('talking');
    
    // 4. Typewriter effect: typing out the funny message letter by letter
    let index = 0;
    messageText.innerHTML = '';
    
    const typeWriter = setInterval(() => {
        messageText.innerHTML += fullMessage.charAt(index);
        index++;
        
        // When the message finishes typing out
        if (index === fullMessage.length) {
            clearInterval(typeWriter);
            // The sheep closes its mouth and stops talking
            jaw.classList.remove('talking');
        }
    }, 50); // This number controls how fast the sheep talks

});
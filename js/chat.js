/*// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCztDZtgZvwkLW2vRs-3RLElSpCD3l1cDo",
  authDomain: "tekanatoweb.firebaseapp.com",
  databaseURL: "https://tekanatoweb-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tekanatoweb",
  storageBucket: "tekanatoweb.firebasestorage.app",
  messagingSenderId: "730896606222",
  appId: "1:730896606222:web:a887db0fc2e9a9dc2b485f",
  measurementId: "G-1GCWSCV5T1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

  // Теперь `database` — это ссылка на вашу Realtime Database, готовая к работе!

  // --- Код для чата будет здесь ---
  const messagesRef = ref(database, 'messages'); // Ссылка на узел 'messages' в вашей базе данных
  const messageInput = document.getElementById('messageInput');
  const nameInput = document.getElementById('messageInput')
  const messagesDiv = document.getElementById('messages');

  // Функция для отправки сообщения
  sendButton.addEventListener('click', () => {
    const messageText = messageInput.value.trim();
    if (messageText) {
      push(messagesRef, {
        text: messageText,
        author: nameInput, // Для простоты, пока все "Anonim". Можно добавить поле для имени.
        timestamp: Date.now()
      })
      .then(() => {
        messageInput.value = ''; // Очищаем поле ввода после отправки
      })
      .catch((error) => {
        console.error("Ошибка при отправке сообщения:", error);
      });
    }
  });

  // Функция для получения сообщений в реальном времени
  onValue(messagesRef, (snapshot) => {
    messagesDiv.innerHTML = ''; // Очищаем div перед добавлением новых сообщений
    const messagesData = snapshot.val(); // Получаем все сообщения
    if (messagesData) {
      // Преобразуем объект сообщений в массив и сортируем по времени
      const messagesList = Object.keys(messagesData).map(key => ({
        id: key,
        ...messagesData[key]
      })).sort((a, b) => a.timestamp - b.timestamp);

      messagesList.forEach(msg => {
        const p = document.createElement('p');
        const date = new Date(msg.timestamp);
        const timeString = `${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
        p.textContent = `[${timeString}] ${msg.author}: ${msg.text}`;
        messagesDiv.appendChild(p);
      });
      // Прокручиваем чат вниз
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
  });
*/
  //well well well

const sendButton = document.getElementById('sendButtonID');
const popupJoke = document.querySelector('.popupWrapper');
const popupClose = document.querySelector('.popupClose');

sendButton.addEventListener('click', () =>{
  popupJoke.style.display = 'block';
});

popupClose.addEventListener('click', () =>{
  popupJoke.style.display = 'none';
});

popupJoke.addEventListener('click', () =>{
  popupJoke.style.display = 'none';
})
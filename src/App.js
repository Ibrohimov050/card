import React from 'react';
import './App.css';

function App() {
    const cardData = [
        { title: "Google", text: "Reference site about Lorem Ipsum, giving information on its origins.", link: "https://google.com", image: "google.png" },
        { title: "Github", text: "Reference site about Lorem Ipsum, giving information on its origins.", link: "https://github.com", image: "github.png" },
        { title: "React ", text: "Reference site about Lorem Ipsum, giving information on its origins.", link: "https://react.dev", image: "logo192.png" },
        { title: "Youtube ", text: "Reference site about Lorem Ipsum, giving information on its origins.", link: "https://youtube.com", image: "youtube.png" },
        { title: "Telegram ", text: "Reference site about Lorem Ipsum, giving information on its origins.", link: "https://telegram.org", image: "Telegram_logo.png" },
        { title: "Instagram", text: "Reference site about Lorem Ipsum, giving information on its origins.", link: "https://instagram.com", image: "Instagram_icon.png" },
        { title: "Card ", text: "Reference site about Lorem Ipsum, giving information on its origins.", link: "https://WhatsApp.com", image: "whatsapp.png" },
    ];

    return (
        <div className="main-wrapper">
            <nav className="navbar">
                <div className="nav-content">
                    <h2>Axborot Tizimi</h2>
                </div>
            </nav>
            <div className="container">
                {cardData.map((card, index) => (
                    <div className="card" key={index}>
                        <h3>{card.title}</h3>
                        <div className="img-container">
                            <img src={card.image} alt={card.title} className="card-image" />
                        </div>
                        <p>{card.text}</p>
                        <a href={card.link} className="card-link" target="_blank" rel="noopener noreferrer">
                            <button className="btn">Read More</button>
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default App;
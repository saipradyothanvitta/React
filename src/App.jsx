import "./App.css";

function App() {
  const name =
    '🗿 Greg "Microwave Johnson" Bread Pitt, The Unpaid Intern Chicken Nugget Destroyer Sir Flushington III Quack Sparrow Tax Fraud Frog Milk Man Mike';

  const title =
    "💀 Keeper of Your Mom's Search History • Consumer of Souls • Conqueror of KFC • Final Boss of Excel Spreadsheets • Pirate Captain and Part-Time Duck • Wanted in 37 Countries • Protector of the Royal Toilet Kingdom • He Who Knows Where You Live • Wielder of Forbidden Knowledge 🌚";

  return (
    <div className="container">
      <h1>⚠️ ELDER ENTITY DETECTED ⚠️</h1>

      <div className="card">
        <h2>{name}</h2>

        <p>{title}</p>

        <button
          onClick={() =>
            alert(
              "🐔 THE UNPAID CHICKEN NUGGET DESTROYER HAS AWAKENED 🐸"
            )
          }
        >
          SUMMON HIM
        </button>
      </div>
    </div>
  );
}

export default App;
import React, { useState } from 'react';

function Counter() {
  
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const buttonStyle = {
    backgroundColor: count > 10 ? 'red' : 'green',
    color: 'white',
    padding: '10px 20px',
    fontSize: '18px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  };

  return (
    
    <div style={{
      border: '2px solid #ddd',
      borderRadius: '10px',
      padding: '20px',
      marginBottom: '30px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2 style={{ color: '#333', marginTop: 0 }}> Задача 1: Счётчик</h2>
      
      {/* Здесь отображается значение счётчика */}
      <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#007bff' }}>
        {count}
      </p>
      
      {/* Кнопка для увеличения счётчика */}
      <button onClick={increaseCount} style={buttonStyle}>
        Увеличить на 1
      </button>
      
      {/* Дополнительная информация при превышении 10 */}
      {count > 10 && (
        <p style={{ color: 'red', marginTop: '10px', fontWeight: 'bold' }}>
          ⚠️ Значение больше 10! Кнопка стала красной.
        </p>
      )}
      
      <p style={{ fontSize: '14px', color: '#666', marginTop: '15px' }}>
        Текущее значение: {count} | Кнопка: {count > 10 ? 'Красная' : 'Зелёная'}
      </p>
    </div>
  );
}

function SimpleForm() {

  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault(); 
    console.log('📝 Значение из формы:', inputValue);
    alert(`Вы ввели: "${inputValue}"`); 
  };

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };

  return (
    <div style={{
      border: '2px solid #ddd',
      borderRadius: '10px',
      padding: '20px',
      backgroundColor: '#f9f9f9'
    }}>
      <h2 style={{ color: '#333', marginTop: 0 }}> Задача 2: Форма</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
            Введите текст:
          </label>
          <input
            type="text"
            value={inputValue}
            onChange={handleChange}
            placeholder="Напишите что-нибудь..."
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '16px',
              border: '1px solid #ccc',
              borderRadius: '5px',
              boxSizing: 'border-box'
            }}
          />
        </div>
        
        <button
          type="submit"
          style={{
            backgroundColor: '#28a745',
            color: 'white',
            padding: '10px 20px',
            fontSize: '16px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#218838'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#28a745'}
        >
          Отправить в консоль
        </button>
      </form>
      
      <p style={{ fontSize: '14px', color: '#666', marginTop: '15px' }}>
        Текущий текст: "{inputValue || '(пусто)'}"
      </p>
    </div>
  );
}

function App() {
  return (
    <div style={{
      maxWidth: '600px',
      margin: '50px auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#333',
        borderBottom: '3px solid #007bff',
        paddingBottom: '10px',
        marginBottom: '30px'
      }}>
         React Практическое задание
      </h1>
      
      {/* Задача 1: Счётчик */}
      <Counter />
      
      {/* Задача 2: Форма */}
      <SimpleForm />
    </div>
  );
}

export default App;
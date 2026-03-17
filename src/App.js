import React from 'react';
import './App.css';


// Данные о книге (обычно приходят с сервера, но здесь мы их захардкодили для примера)
const bookData = {
  title: "Мастер и Маргарита",
  author: "Михаил Афанасьевич Булгаков",
  genre: "Роман / Мистика / Сатира",
  pages: 448,
coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400",
  reviews: [
    {
      id: 1,
      user: "Алексей Петров",
      rating: 5,
      text: "Шедевр русской литературы! Перечитываю каждый год и открываю новые смыслы."
    },
    {
      id: 2,
      user: "Елена Смирнова",
      rating: 4,
      text: "Очень интересная книга, особенно главы про Понтия Пилата. Немного сложна для первого прочтения."
    },
    {
      id: 3,
      user: "Дмитрий Волков",
      rating: 5,
      text: "Булгаков — гений. Сочетание юмора, мистики и философии просто поражает воображение."
    }
  ]
};

// Функциональный компонент для отображения одной рецензии
function ReviewItem({ review }) {
  return (
    <div style={styles.reviewCard}>
      <h4 style={styles.reviewUser}>{review.user}</h4>
      <div style={styles.rating}>Рейтинг: {'⭐'.repeat(review.rating)}</div>
      <p style={styles.reviewText}>"{review.text}"</p>
    </div>
  );
}

// Основной функциональный компонент приложения
function App() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Моя любимая книга</h1>
      </header>

      <main style={styles.main}>
        {/* Карточка книги */}
        <article style={styles.bookCard}>
          <img 
            src={bookData.coverUrl} 
            alt={`Обложка книги ${bookData.title}`} 
            style={styles.coverImage}
          />
          
          <div style={styles.bookInfo}>
            <h2 style={styles.bookTitle}>{bookData.title}</h2>
            
            <ul style={styles.detailsList}>
              <li><strong>Автор:</strong> {bookData.author}</li>
              <li><strong>Жанр:</strong> {bookData.genre}</li>
              <li><strong>Количество страниц:</strong> {bookData.pages}</li>
            </ul>
            
            <p style={styles.description}>
              Это роман о дьяволе, посетившем Москву 1930-х годов, о любви Мастера и Маргариты, 
              и о событиях в древнем Ершалаиме. Книга поднимает вечные вопросы добра и зла, 
              трусости и совести.
            </p>
          </div>
        </article>

        {/* Секция рецензий */}
        <section style={styles.reviewsSection}>
          <h3 style={styles.sectionTitle}>Отзывы читателей</h3>
          <div style={styles.reviewsGrid}>
            {bookData.reviews.map((review) => (
              <ReviewItem key={review.id} review={review} />
            ))}
          </div>
        </section>
      </main>

      <footer style={styles.footer}>
        <p>Создано с помощью React & JSX</p>
      </footer>
    </div>
  );
}

// Простые inline-стили для демонстрации (чтобы не создавать отдельный CSS файл)
const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f4f4f9',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    color: '#333'
  },
  header: {
    backgroundColor: '#2c3e50',
    color: '#ecf0f1',
    padding: '20px',
    textAlign: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  },
  main: {
    maxWidth: '800px',
    margin: '40px auto',
    padding: '0 20px',
    flex: 1
  },
  bookCard: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '30px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'row',
    gap: '30px',
    alignItems: 'flex-start',
    flexWrap: 'wrap'
  },
  coverImage: {
    width: '200px',
    height: 'auto',
    borderRadius: '4px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
  },
  bookInfo: {
    flex: 1,
    minWidth: '300px'
  },
  bookTitle: {
    marginTop: 0,
    fontSize: '2rem',
    color: '#2c3e50',
    marginBottom: '10px'
  },
  detailsList: {
    listStyle: 'none',
    padding: 0,
    lineHeight: '1.8',
    fontSize: '1.1rem',
    marginBottom: '20px'
  },
  description: {
    lineHeight: '1.6',
    color: '#555'
  },
  reviewsSection: {
    marginTop: '40px'
  },
  sectionTitle: {
    borderBottom: '2px solid #2c3e50',
    paddingBottom: '10px',
    marginBottom: '20px'
  },
  reviewsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  },
  reviewCard: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
    borderLeft: '4px solid #3498db'
  },
  reviewUser: {
    margin: '0 0 5px 0',
    fontSize: '1.1rem'
  },
  rating: {
    fontSize: '0.9rem',
    color: '#f39c12',
    marginBottom: '10px'
  },
  reviewText: {
    fontStyle: 'italic',
    color: '#666',
    margin: 0
  },
  footer: {
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#2c3e50',
    color: '#bdc3c7',
    fontSize: '0.9rem'
  }
};

export default App;
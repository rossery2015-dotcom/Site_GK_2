'use client';

import { useState, useEffect } from 'react';
import styles from './PromoSection.module.css';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const PromoSection = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 1,
    hours: 9,
    minutes: 7,
    seconds: 57
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        let { days, hours, minutes, seconds } = prevTime;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          seconds = 59;
          minutes--;
        } else if (hours > 0) {
          seconds = 59;
          minutes = 59;
          hours--;
        } else if (days > 0) {
          seconds = 59;
          minutes = 59;
          hours = 23;
          days--;
        }
        
        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.background}>
      <div className={styles.container}>
        {/* Главная синяя карточка - точные размеры из Figma */}
        <div className={styles.mainCard}>
          <h1 className={styles.mainTitle}>–25% и ключи уже в этом году</h1>
          <p className={styles.mainSubtitle}>Даже на квартиры с мебелью и декором</p>
          
          <div className={styles.timerSection}>
            <p className={styles.timerLabel}>До окончания программы:</p>
            <div className={styles.timer}>
              <div className={styles.timeBlock}>
                <span className={styles.timeNumber}>{String(timeLeft.days).padStart(2, '0')}</span>
                <span className={styles.timeLabel}>день</span>
              </div>
              <span className={styles.timeSeparator}>:</span>
              <div className={styles.timeBlock}>
                <span className={styles.timeNumber}>{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className={styles.timeLabel}>часов</span>
              </div>
              <span className={styles.timeSeparator}>:</span>
              <div className={styles.timeBlock}>
                <span className={styles.timeNumber}>{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className={styles.timeLabel}>мин.</span>
              </div>
              <span className={styles.timeSeparator}>:</span>
              <div className={styles.timeBlock}>
                <span className={styles.timeNumber}>{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className={styles.timeLabel}>сек.</span>
              </div>
            </div>
          </div>
          
          {/* Декоративный круг с иконкой */}
          <div className={styles.decorativeCircle}>
            <svg width="66" height="50" viewBox="0 0 66 50" fill="none">
              <g>
                <path d="M17.38 0.69L32.67 24.31L47.96 0.69L17.38 0.69Z" fill="#FFFFFF"/>
                <path d="M17.38 49.31L32.67 25.69L47.96 49.31L17.38 49.31Z" fill="#FFFFFF"/>
              </g>
            </svg>
          </div>
          
          {/* Кнопка "Подробнее" */}
          <div className={styles.detailsButton}>
            <span>Подробнее</span>
          </div>
        </div>

        {/* Первая карточка - коммерческая недвижимость */}
        <div className={`${styles.card} ${styles.firstCard}`}>
          <div className={styles.cardIcon}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 6L8 2L14 6V14H10V10H6V14H2V6Z" fill="#007BFB"/>
            </svg>
          </div>
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle}>Скидка 20% на готовые коммерческие помещения</h3>
            <p className={styles.cardSubtitle}>При 100% оплате до 1 июля</p>
          </div>
        </div>

        {/* Вторая карточка - для инвесторов */}
        <div className={`${styles.card} ${styles.secondCard}`}>
          <div className={styles.cardIcon}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 1L15 4V12L8 15L1 12V4L8 1Z" fill="#007BFB"/>
            </svg>
          </div>
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle}>Уникально для инвесторов!</h3>
            <p className={styles.cardSubtitle}>Первый на рынке ЗПИФ с квартирами для сдачи в аренду</p>
          </div>
        </div>

        {/* Большая карточка справа */}
        <div className={styles.largeCard}>
          <div className={styles.largeCardButton}>
            <span>Подробнее</span>
          </div>
          
          {/* Индикаторы слайдера */}
          <div className={styles.slideIndicators}>
            <div className={`${styles.indicator} ${styles.small}`}></div>
            <div className={`${styles.indicator} ${styles.medium}`}></div>
            <div className={`${styles.indicator} ${styles.large} ${styles.active}`}></div>
            <div className={`${styles.indicator} ${styles.medium}`}></div>
            <div className={`${styles.indicator} ${styles.small}`}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoSection;

# Автотесты для платежной формы (Playwright + TypeScript)

Проект содержит автоматизированные сценарии для проверки валидации лимитов и корректности расчета суммы платежа.

### Подготовка к запуску

1.  **Установите зависимости**:

    ```bash
    npm install
    ```

2.  **Установите браузеры**:

    ```bash
    npx playwright install chromium
    ```

3.  **Настройте окружение**:
    Создайте в корне проекта файл `.env` и добавьте в него следующие переменные:
    ```env
    BASE_URL=https://app.stage.p.ab-payments.ru
    USER_EMAIL=autoCandidate01@ab-payments.ru
    USER_PASS=Candidatepass123!
    ```

---

### Запуск тестов

- **Запуск всех тестов (headless режим)**:

  ```bash
  npx playwright test
  ```

- **Запуск в режиме UI (с визуализацией действий)**:

  ```bash
  npx playwright test --ui
  ```

- **Просмотр отчета после прогона**:
  ```bash
  npx playwright show-report
  ```

---

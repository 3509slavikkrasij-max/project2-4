function chatApp() {
  return {
    username: '',
    password: '',
    accessToken: '',
    userId: '',
    error: '',

    async login() {
      // Перевірка полів
      if (!this.username.trim() || !this.password.trim()) {
        this.error = 'Будь ласка, заповніть усі поля.';
        return;
      }

      try {
        const res = await fetch('https://matrix.org/_matrix/client/r0/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'm.login.password',
            user: this.username,
            password: this.password
          })
        });

        const data = await res.json();

        if (data.access_token) {
          this.accessToken = data.access_token;
          this.userId = data.user_id;
          this.error = '';
        } else {
          // Локалізація повідомлення про помилку
          this.error = 'Невірний логін або пароль. Перевірте введені дані.';
        }

      } catch (e) {
        this.error = 'Помилка при з’єднанні з сервером. Спробуйте пізніше.';
        console.error('Login error:', e);
      }
    }
  };
}

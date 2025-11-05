// Условие: Создай страницу с формой входа, которая содержит: поле email; поле password;
// флажок Запомнить меня; кнопку Войти. После нажатия кнопки:
// Проверь, чтобы: Email был корректным (через RegExp);
// Пароль не был пустым. Если форма заполнена правильно:
// Покажи сообщение “Добро пожаловать, [email]!”;
// Если пользователь отметил чекбокс “Запомнить меня” — сохрани email в cookie на 7 дней.
// Если cookie уже существует — сразу показывай приветствие без формы.

const form = document.querySelector("#form");
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passRe = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

const existingEmail = document.cookie.match(
  /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/
);

if (existingEmail) {
  alert(`Welcome, ${existingEmail}`);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const data = new FormData(form);

  let email = data.get("email");
  let pass = data.get("pass");

  if (!emailRe.test(email)) {
    alert("Invalid email");
    return;
  }

  if (!passRe.test(pass)) {
    alert(
      "Invalid password. Password must contain at least 8 letters, both number and letter"
    );
    return;
  }

  alert(`Welcome, ${email}`);

  if (data.get("check")) {
    document.cookie = `user =email: ${email}, password: ${pass}; max-age = ${
      7 * 24 * 3600
    }; path =\\`;
  }
});

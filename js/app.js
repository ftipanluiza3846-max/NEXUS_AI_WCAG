
// ===========================================
// NEXUS AI - ACCESIBILIDAD WCAG 2.2
// ===========================================

document.addEventListener("DOMContentLoaded", () => {

    const root = document.documentElement;

    const themeButton = document.getElementById("theme-toggle");
    const increaseButton = document.getElementById("increase-text");
    const resetButton = document.getElementById("reset-text");
    const status = document.getElementById("access-status");

    // Recuperar preferencias almacenadas

    let theme = localStorage.getItem("nexus-theme") || "light";

    let fontSize = Number(
        localStorage.getItem("nexus-font-size")
    ) || 100;

    fontSize = Math.min(200, Math.max(100, fontSize));

    // Mensajes para lectores de pantalla

    function announce(message) {
        if (status) {
            status.textContent = message;
        }
    }

    // Aplicar modo claro u oscuro

    function applyTheme() {

        root.setAttribute("data-theme", theme);

        if (themeButton) {

            themeButton.textContent =
                theme === "dark"
                    ? "Modo claro"
                    : "Modo oscuro";

            themeButton.setAttribute(
                "aria-label",
                theme === "dark"
                    ? "Activar modo claro"
                    : "Activar modo oscuro"
            );

            themeButton.removeAttribute("aria-pressed");
        }

        localStorage.setItem("nexus-theme", theme);
    }

    // Cambiar tema

    if (themeButton) {

        themeButton.addEventListener("click", () => {

            theme = theme === "light" ? "dark" : "light";

            applyTheme();

            announce(
                theme === "dark"
                    ? "Modo oscuro activado."
                    : "Modo claro activado."
            );
        });
    }

    // Aplicar tamaño de texto

    function applyFontSize() {

        root.style.fontSize = fontSize + "%";

        localStorage.setItem(
            "nexus-font-size",
            fontSize
        );
    }

    // Aumentar tamaño del texto

    if (increaseButton) {

        increaseButton.addEventListener("click", () => {

            if (fontSize < 200) {

                fontSize = Math.min(200, fontSize + 10);

                applyFontSize();

                announce(
                    "Tamaño del texto al " + fontSize + " por ciento."
                );

            } else {

                announce("Se alcanzó el tamaño máximo del texto.");
            }
        });
    }

    // Restablecer tamaño original

    if (resetButton) {

        resetButton.addEventListener("click", () => {

            fontSize = 100;

            applyFontSize();

            announce("Tamaño original del texto restablecido.");
        });
    }

    // Cargar configuración inicial

    applyTheme();
    applyFontSize();

    console.log("NEXUS AI: accesibilidad inicializada.");

});


// ===========================================
// NEXUS AI - ASISTENTE VIRTUAL
// ===========================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("chat-form");
    const question = document.getElementById("question");
    const messages = document.getElementById("chat-messages");
    const error = document.getElementById("question-error");
    const status = document.getElementById("access-status");

    if (!form || !question || !messages) return;

    let lastResponse = "Hola, soy NEXUS AI. ¿En qué puedo ayudarte?";

    function announce(text) {
        if (status) status.textContent = text;
    }

    // Respuestas simuladas

    function generateResponse(text) {

        const query = text.toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        if (query.includes("organizar") || query.includes("dia")) {

            return "Para organizar tu día:\n\n" +
                "1. Identifica tus actividades prioritarias.\n" +
                "2. Establece horarios realistas.\n" +
                "3. Divide las tareas complejas en pasos pequeños.\n" +
                "4. Programa descansos.\n" +
                "5. Revisa tus resultados al finalizar el día.";
        }

        if (query.includes("productividad")) {

            return "Puedes mejorar tu productividad aplicando estas recomendaciones:\n\n" +
                "1. Utiliza la técnica Pomodoro.\n" +
                "2. Elimina las distracciones.\n" +
                "3. Define objetivos alcanzables.\n" +
                "4. Organiza tus tareas en el Dashboard de NEXUS AI.";
        }

        if (query.includes("accesibilidad") || query.includes("wcag")) {

            return "La accesibilidad digital permite que todas las personas puedan utilizar aplicaciones y sitios web.\n\n" +
                "WCAG 2.2 establece cuatro principios:\n" +
                "1. Perceptible.\n" +
                "2. Operable.\n" +
                "3. Comprensible.\n" +
                "4. Robusto.";
        }

        if (query.includes("inteligencia") || /\bia\b/.test(query)) {

            return "La inteligencia artificial es una tecnología que permite desarrollar sistemas capaces de realizar tareas asociadas con capacidades humanas, como reconocer patrones, procesar información y resolver problemas.\n\n" +
                "NEXUS AI es un prototipo académico que simula algunas de estas funciones.";
        }

        if (query.includes("hola") || query.includes("buenos")) {

            return "¡Hola! Bienvenido a NEXUS AI. Puedo ayudarte con organización, productividad, inteligencia artificial y accesibilidad digital.";
        }

        if (query.includes("gracias")) {

            return "¡Con mucho gusto! Estoy aquí para ayudarte a explorar las funcionalidades de NEXUS AI.";
        }

        return "Gracias por tu consulta. Actualmente soy un asistente de demostración con respuestas simuladas.\n\n" +
            "Puedes preguntarme sobre productividad, organización personal, inteligencia artificial o accesibilidad digital.";
    }

    // Agregar mensajes al historial

    function addMessage(author, text, type) {

        const article = document.createElement("article");

        article.className = "message " + type;

        const title = document.createElement("h3");
        title.textContent = author;

        const paragraph = document.createElement("p");
        paragraph.textContent = text;

        article.append(title, paragraph);
        messages.appendChild(article);

        messages.scrollTop = messages.scrollHeight;
    }

    // Validación del formulario

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const text = question.value.trim();

        if (text.length < 3) {

            error.textContent =
                "Por favor, escribe una consulta de al menos 3 caracteres.";

            question.setAttribute("aria-invalid", "true");
            question.focus();

            return;
        }

        if (text.length > 500) {

            error.textContent =
                "La consulta no puede superar los 500 caracteres.";

            question.setAttribute("aria-invalid", "true");
            question.focus();

            return;
        }

        error.textContent = "";
        question.removeAttribute("aria-invalid");

        addMessage("Tú", text, "user-message");

        lastResponse = generateResponse(text);

        addMessage("NEXUS AI", lastResponse, "bot-message");

        question.value = "";
        question.focus();
    });

    // Limpiar errores al escribir

    question.addEventListener("input", () => {

        if (question.value.trim().length >= 3) {

            error.textContent = "";
            question.removeAttribute("aria-invalid");
        }
    });

    // Preguntas sugeridas

    document.querySelectorAll(".suggestion-btn")
        .forEach(button => {

            button.addEventListener("click", () => {

                question.value = button.dataset.question;

                form.requestSubmit();
            });
        });

    // Lectura de respuestas mediante voz

    document.getElementById("read-response")
        .addEventListener("click", () => {

            if (!("speechSynthesis" in window)) {

                announce("La lectura por voz no está disponible.");

                alert("Tu navegador no admite la lectura por voz.");

                return;
            }

            window.speechSynthesis.cancel();

            const speech = new SpeechSynthesisUtterance(lastResponse);

            speech.lang = "es-EC";
            speech.rate = 0.9;

            window.speechSynthesis.speak(speech);

            announce("Lectura de la respuesta iniciada.");
        });

    // Detener lectura

    document.getElementById("stop-reading")
        .addEventListener("click", () => {

            if ("speechSynthesis" in window) {

                window.speechSynthesis.cancel();

                announce("Lectura detenida.");
            }
        });

    // Limpiar conversación

    document.getElementById("clear-chat")
        .addEventListener("click", () => {

            if ("speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }

            messages.replaceChildren();

            lastResponse =
                "Hola, soy NEXUS AI. ¿En qué puedo ayudarte?";

            addMessage("NEXUS AI", lastResponse, "bot-message");

            question.value = "";
            error.textContent = "";

            question.removeAttribute("aria-invalid");

            announce("Conversación eliminada.");

            question.focus();
        });

});


// ===========================================
// NEXUS AI - DASHBOARD INTELIGENTE
// ===========================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("task-form");

    if (!form) return;

    const taskName = document.getElementById("task-name");
    const taskPriority = document.getElementById("task-priority");
    const taskDate = document.getElementById("task-date");
    const taskError = document.getElementById("task-error");
    const taskFilter = document.getElementById("task-filter");
    const taskList = document.getElementById("task-list");
    const emptyTasks = document.getElementById("empty-tasks");
    const status = document.getElementById("access-status");

    let tasks = [];

    // Recuperar actividades almacenadas

    try {
        const saved = JSON.parse(
            localStorage.getItem("nexus-tasks") || "[]"
        );

        tasks = Array.isArray(saved) ? saved : [];

    } catch {
        tasks = [];
    }

    // Notificaciones accesibles

    function announce(message) {
        if (status) {
            status.textContent = message;
        }
    }

    // Guardar actividades

    function saveTasks() {

        try {
            localStorage.setItem(
                "nexus-tasks",
                JSON.stringify(tasks)
            );

            return true;

        } catch {
            announce("No fue posible guardar los cambios localmente.");
            return false;
        }

    }

    // Actualizar estadísticas

    function updateStats() {

        const total = tasks.length;

        const completed = tasks.filter(
            task => task.completed
        ).length;

        const pending = total - completed;

        const percentage = total === 0
            ? 0
            : Math.round((completed / total) * 100);

        document.getElementById("total-tasks")
            .textContent = total;

        document.getElementById("pending-tasks")
            .textContent = pending;

        document.getElementById("completed-tasks")
            .textContent = completed;

        document.getElementById("productivity")
            .textContent = percentage + "%";

        const progress = document.getElementById("task-progress");

        progress.value = percentage;
        progress.textContent = percentage + "%";

        document.getElementById("progress-description")
            .textContent = total === 0
                ? "Aún no tienes actividades registradas."
                : "Has completado " + completed +
                  " de " + total + " actividades.";

    }

    // Mostrar actividades

    function renderTasks(focusId = null) {

        taskList.replaceChildren();

        let filteredTasks = tasks;

        if (taskFilter.value === "pending") {

            filteredTasks = tasks.filter(
                task => !task.completed
            );

        } else if (taskFilter.value === "completed") {

            filteredTasks = tasks.filter(
                task => task.completed
            );
        }

        emptyTasks.hidden = filteredTasks.length > 0;

        let nextFocus = null;

        filteredTasks.forEach(task => {

            const item = document.createElement("li");

            item.className = task.completed
                ? "task-item task-completed"
                : "task-item";

            const title = document.createElement("h3");
            title.textContent = task.name;

            const priority = document.createElement("p");

            priority.textContent =
                "Prioridad: " + task.priority;

            const date = document.createElement("p");

            date.textContent = task.date
                ? "Fecha de cumplimiento: " +
                  task.date.split("-").reverse().join("/")
                : "Sin fecha de cumplimiento.";

            const taskStatus = document.createElement("p");

            taskStatus.className = "task-status";

            taskStatus.textContent = task.completed
                ? "Estado: Completada"
                : "Estado: Pendiente";

            const actions = document.createElement("div");

            actions.className = "task-actions";

            // Botón para completar actividad

            const completeButton = document.createElement("button");

            completeButton.type = "button";
            completeButton.className = "btn primary";

            completeButton.textContent = task.completed
                ? "Marcar pendiente"
                : "Completar";

            completeButton.setAttribute(
                "aria-label",
                completeButton.textContent + ": " + task.name
            );

            completeButton.addEventListener("click", () => {

                task.completed = !task.completed;

                const saved = saveTasks();

                renderTasks(task.id);

                if (saved) {
                    announce(
                        task.name + ": " +
                        (task.completed
                            ? "actividad completada."
                            : "actividad pendiente.")
                    );
                }

            });

            if (task.id === focusId) {
                nextFocus = completeButton;
            }

            // Botón para eliminar actividad

            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Eliminar";

            deleteButton.setAttribute(
                "aria-label",
                "Eliminar actividad: " + task.name
            );

            deleteButton.addEventListener("click", () => {

                const confirmed = confirm(
                    "¿Deseas eliminar la actividad " +
                    task.name + "?"
                );

                if (!confirmed) return;

                tasks = tasks.filter(
                    current => current.id !== task.id
                );

                const saved = saveTasks();

                renderTasks();

                taskFilter.focus();

                if (saved) {
                    announce("Actividad eliminada: " + task.name);
                }

            });

            actions.append(completeButton, deleteButton);

            item.append(
                title,
                priority,
                date,
                taskStatus,
                actions
            );

            taskList.appendChild(item);

        });

        updateStats();

        if (focusId !== null) {
            (nextFocus || taskFilter).focus();
        }

    }

    // Validación y registro de actividades

    form.addEventListener("submit", event => {

        event.preventDefault();

        const name = taskName.value.trim();

        if (name.length < 3 || name.length > 100) {

            taskError.textContent =
                "Escribe un nombre de entre 3 y 100 caracteres.";

            taskName.setAttribute("aria-invalid", "true");
            taskName.focus();

            return;

        }

        taskError.textContent = "";

        taskName.removeAttribute("aria-invalid");

        const newTask = {

            id: Date.now().toString() +
                Math.random().toString(36).slice(2),

            name: name,

            priority: taskPriority.value,

            date: taskDate.value,

            completed: false

        };

        tasks.push(newTask);

        const saved = saveTasks();

        form.reset();

        taskFilter.value = "all";

        renderTasks();

        if (saved) {
            announce("Actividad registrada correctamente: " + name);
        }

        taskName.focus();

    });

    // Limpiar errores de validación

    taskName.addEventListener("input", () => {

        if (taskName.value.trim().length >= 3 &&
            taskName.value.trim().length <= 100) {

            taskError.textContent = "";

            taskName.removeAttribute("aria-invalid");

        }

    });

    // Filtrar actividades

    taskFilter.addEventListener("change", () => {

        renderTasks();

        announce(
            "Filtro aplicado. " +
            taskList.children.length +
            " actividades disponibles."
        );

    });

    // Cargar actividades al iniciar

    renderTasks();

});


// ===========================================
// NEXUS AI - ACCESO Y REGISTRO SIMULADOS
// ===========================================

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("login-form");

    if (!form) return;

    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const fullName = document.getElementById("full-name");
    const nameGroup = document.getElementById("name-group");
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const passwordError = document.getElementById("password-error");
    const success = document.getElementById("login-success");
    const showPassword = document.getElementById("show-password");
    const switchMode = document.getElementById("switch-mode");
    const submitButton = document.getElementById("login-submit");
    const title = document.getElementById("login-title");
    const description = document.getElementById("login-description");
    const switchDescription = document.getElementById("switch-description");
    const continueLink = document.getElementById("continue-dashboard");

    let registerMode = false;

    // Mostrar u ocultar contraseña

    function hidePassword() {

        password.type = "password";
        showPassword.textContent = "Mostrar contraseña";

    }

    showPassword.addEventListener("click", () => {

        const visible = password.type === "password";

        password.type = visible ? "text" : "password";

        showPassword.textContent = visible
            ? "Ocultar contraseña"
            : "Mostrar contraseña";

    });

    // Funciones de validación accesible

    function setError(input, error, message) {

        input.setAttribute("aria-invalid", "true");
        error.textContent = message;

    }

    function clearError(input, error) {

        input.removeAttribute("aria-invalid");
        error.textContent = "";

    }

    function clearAllErrors() {

        clearError(fullName, nameError);
        clearError(email, emailError);
        clearError(password, passwordError);

    }

    // Cambiar entre acceso y registro

    switchMode.addEventListener("click", () => {

        registerMode = !registerMode;

        form.reset();
        clearAllErrors();
        hidePassword();

        success.textContent = "";
        continueLink.hidden = true;

        nameGroup.hidden = !registerMode;
        fullName.required = registerMode;

        password.autocomplete = registerMode
            ? "new-password"
            : "current-password";

        title.textContent = registerMode
            ? "Crear cuenta"
            : "Iniciar sesión";

        submitButton.textContent = registerMode
            ? "Registrarse"
            : "Iniciar sesión";

        description.textContent = registerMode
            ? "Completa tus datos de demostración."
            : "Ingresa tus datos de demostración.";

        switchDescription.textContent = registerMode
            ? "¿Ya tienes una cuenta?"
            : "¿No tienes una cuenta?";

        switchMode.textContent = registerMode
            ? "Volver a iniciar sesión"
            : "Crear cuenta";

        document.title = title.textContent + " | NEXUS AI";

        (registerMode ? fullName : email).focus();

    });

    // Validación del formulario

    form.addEventListener("submit", event => {

        event.preventDefault();

        clearAllErrors();
        success.textContent = "";
        continueLink.hidden = true;

        let firstInvalid = null;

        if (registerMode &&
            fullName.value.trim().length < 3) {

            setError(
                fullName,
                nameError,
                "Escribe un nombre de al menos 3 caracteres."
            );

            firstInvalid = fullName;

        }

        if (!email.value.trim() || !email.validity.valid) {

            setError(
                email,
                emailError,
                "Ingresa un correo válido. Ejemplo: usuario@ejemplo.com."
            );

            if (!firstInvalid) firstInvalid = email;

        }

        if (password.value.length < 8) {

            setError(
                password,
                passwordError,
                "La contraseña debe contener al menos 8 caracteres."
            );

            if (!firstInvalid) firstInvalid = password;

        }

        if (firstInvalid) {

            firstInvalid.focus();
            return;

        }

        success.textContent = registerMode
            ? "Registro simulado realizado correctamente."
            : "Inicio de sesión simulado correctamente.";

        password.value = "";
        hidePassword();

        continueLink.hidden = false;

    });

    // Limpiar errores cuando se corrigen los campos

    fullName.addEventListener("input", () => {

        if (fullName.value.trim().length >= 3) {
            clearError(fullName, nameError);
        }

    });

    email.addEventListener("input", () => {

        if (email.value.trim() && email.validity.valid) {
            clearError(email, emailError);
        }

    });

    password.addEventListener("input", () => {

        if (password.value.length >= 8) {
            clearError(password, passwordError);
        }

    });

    form.addEventListener("input", () => {

        success.textContent = "";
        continueLink.hidden = true;

    });

});

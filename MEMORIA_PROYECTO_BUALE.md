# Memoria del Proyecto: App Móvil BUALE
**Fecha de registro:** Junio 2026
**Tecnología actual del prototipo:** React (Vite) + PWA
**Objetivo Final:** Aplicación móvil nativa (Android/iOS) conectada a la tienda WooCommerce de Buale.cl.

---

## 1. Resumen de lo Logrado (Fase Prototipo)
- **Diseño UI/UX:** Se construyó una interfaz interactiva simulando una app nativa, con navegación por pestañas (Inicio, Categorías, Carro, Avisos, Perfil).
- **Identidad Visual:** Se implementaron los colores exactos de BUALE (Verde Lima `#c1d82f`, Azul Oscuro, fondos blancos) y se reemplazó el texto por el logo oficial extraído del sitio web.
- **Interacciones:** 
  - Vista de detalles de producto (foto completa, calificaciones, descripción).
  - Lógica funcional del carrito de compras (suma, elimina y calcula total).
  - Notificaciones estilo "Toasts" para simular interacciones ("Agregado al carro", "Simulando pago").
  - Animaciones (Glassmorphism en la cabecera, botones dinámicos).
- **PWA y Modo Offline:** Se transformó el proyecto en una Aplicación Web Progresiva (PWA). Se descargaron todas las imágenes de Unsplash y de Buale localmente (`/public/images/`) para garantizar que la app pueda instalarse y abrirse en "Modo Avión" sin requerir conexión a internet para la presentación.
- **Despliegue:** Desplegado mediante Netlify Drop para instalar en el celular.
- **Repositorio y Colaboración:** El código fuente se inicializó con Git y se subió a GitHub (repositorio público [ItsChrisPJ/buale-app-prototype](https://github.com/ItsChrisPJ/buale-app-prototype)) para compartirlo con otros desarrolladores y permitir su clonación.

---

## 2. Hoja de Ruta para Fase de Producción (Si hay Luz Verde)

Si el jefe de BUALE aprueba el proyecto, estos son los pasos técnicos exactos que tú (como Project Manager) y yo (Antigravity como desarrollador) ejecutaremos:

### Paso 1: Migración a React Native (Expo)
- Dejaremos este prototipo web y abriremos un nuevo proyecto usando **Expo / React Native**. 
- Esta tecnología nos permitirá usar el mismo diseño que ya aprobamos, pero esta vez generará archivos `.apk` (Android) e `.ipa` (iOS) reales para subir a las tiendas.

### Paso 2: Conexión con WooCommerce (Backend)
- Solicitar a jefatura acceso al administrador de WordPress.
- Generar las claves de la **API REST de WooCommerce** (Consumer Key y Consumer Secret).
- *Seguridad:* Estas claves se guardarán en un archivo `.env` en tu computadora. Antigravity programará las conexiones `fetch` para traer los productos reales, el stock y mandar los pedidos sin intervenir los servidores internos de BUALE.

### Paso 3: Pasarela de Pagos
- Usaremos un **WebView** para el momento del Checkout. Es decir, la gente navegará por la App de forma ultrarrápida, pero al pagar, se abrirá la pasarela segura que BUALE ya tiene configurada en su web (Webpay, MercadoPago, etc.). Esto ahorra semanas de desarrollo y problemas legales.

### Paso 4: Cuentas de Desarrollador
- Crear cuenta en **Google Play Console** ($25 USD, pago único).
- Crear cuenta en **Apple Developer Program** ($99 USD al año).

---

## 3. Consideraciones y "Preguntas Difíciles" (Argumentario para el Jefe)
- **¿Se va a caer el servidor si lanzamos la app?** No. La app consume mucho menos recursos que la página web. Solo solicita texto plano (JSON), por lo que si el hosting actual aguanta la web, aguantará la app sin problemas.
- **¿En cuánto tiempo se publica?** Al tiempo de desarrollo siempre hay que sumarle **1 a 2 semanas** extra, ya que Apple y Google revisan manualmente las apps antes de aprobarlas y pueden pedir cambios.
- **Mantenimiento futuro:** La app requerirá mantenimiento técnico al menos 1 o 2 veces al año para asegurar compatibilidad con los nuevos modelos de iPhone y Android que salgan al mercado.
- **Marketing:** Será vital acompañar el lanzamiento con campañas (ej. "10% de descuento comprando desde la App") y códigos QR en los empaques físicos de BUALE para asegurar descargas.

---

## Mensaje para Antigravity (IA) en la próxima sesión:
Si estás leyendo esto al iniciar una nueva sesión, significa que el usuario ha vuelto para continuar con la App de BUALE. 
**Contexto inmediato:** Ya tenemos un prototipo en React/Vite. Pregunta al usuario si obtuvimos "luz verde" para iniciar el proyecto en React Native o si debemos seguir puliendo este prototipo web. Mantén siempre el enfoque alentador, guiándolo paso a paso sin abrumarlo con comandos complejos a menos que se requiera.

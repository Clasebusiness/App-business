B AI · INSTALACIÓN EN ANDROID
============================

Esta versión PWA parte de B-AI-App.html y conserva sus pantallas,
logotipo, colores y lógica. Añade los archivos de instalación,
el botón Instalar B AI, un ícono y la caché básica sin conexión.
No es un APK ni un paquete para publicar en Google Play.

1. PUBLICAR EN INTERNET
Descomprime este ZIP y sube TODOS los archivos y la carpeta icons
al mismo directorio de tu hosting. index.html es el archivo de inicio.
Mantén sus nombres y rutas relativas.

Si utilizas GitHub + Vercel:
- Crea un repositorio para B AI (puede ser privado).
- Carga todo el contenido de esta carpeta, incluido index.html.
- En Vercel, crea un proyecto nuevo e importa ese repositorio.
- Configura un sitio estático / Framework Preset: Other.
- No requiere comandos de instalación o compilación. Usa la raíz
  del proyecto como directorio publicado.
- Despliega y copia la dirección HTTPS de producción.

No uses el ZIP como una página web ni abras index.html desde el
explorador de archivos del celular para instalar. Se necesita una
dirección web HTTPS (localmente, localhost sirve para desarrollo).

2. INSTALAR EN ANDROID
- En el celular, abre Chrome.
- Visita la dirección HTTPS de B AI.
- Toca Instalar B AI y acepta la opción del navegador.
  Si no aparece el aviso, toca los tres puntos de Chrome y busca
  Instalar aplicación o Añadir a pantalla de inicio.
- B AI aparecerá en el inicio o lanzador. Ábrela desde su icono.
- Android o Chrome pueden ofrecer una opción de acceso directo
  en lugar de instalación completa, según su versión y configuración.

3. COMPROBAR SIN INTERNET
Abre la aplicación con Internet antes de cerrar Chrome; espera a que
el service worker termine de instalarse. Después puedes comprobar
el modo avión. Los recursos iniciales quedan en la caché local; si
el navegador elimina sus datos, será necesaria otra visita online.

4. ALCANCE ACTUAL
Los datos de prueba y cambios se guardan en localStorage del
dispositivo/origen. No se sincronizan entre celulares, computadores
o usuarios. No hay autenticación real, pagos ni IA facial conectada.
No ingreses datos reales de clientes hasta implementar el servidor y
controles de seguridad correspondientes. Si cambias el dominio, los
datos de prueba guardados en la dirección anterior no se transfieren.

5. ACTUALIZACIONES
Al modificar cualquier recurso cacheado, cambia el valor CACHE_NAME
en sw.js (el sufijo de versión) junto con el despliegue.
Sirve sw.js sin caché HTTP prolongada para facilitar actualizaciones.
Los archivos están preparados para alojamiento estático.
La publicación HTTPS y la instalación final se deben probar en Chrome
de un dispositivo Android real.

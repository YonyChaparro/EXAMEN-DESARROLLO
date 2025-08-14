# Formulario de Registro

Este proyecto es un formulario web desarrollado con **HTML5**, **Tailwind CSS** y un servidor en **Node.js**.  
El sistema está configurado para que **frontend** y **backend** se sirvan en el mismo puerto (`http://localhost:3000`), facilitando su despliegue.

#Pido disculpas porque la aplicación debió desarrollarse únicamente como backend o únicamente como frontend, pero terminé creando una app que integra ambas cosas. Cuando leí bien las instrucciones, ya era demasiado tarde para cambiar el enfoque.

## 📋 Características
- Estilo limpio y responsivo con **Tailwind CSS v3**.
- Validaciones básicas (`required`, `maxlength`).
- Botón con efecto hover.
- Título centrado y opción de caja con transparencia y desenfoque.
- Servidor en Node.js que sirve el frontend y maneja el backend en el mismo puerto.

## 🛠️ Tecnologías utilizadas
- **Lenguaje:** HTML **v5**
- **Framework de estilos:** Tailwind CSS **v3** (via CDN)
- **Backend:** Node.js **v20**
- **Servidor:** Express.js

## 🚀 Ejecución
1. Clona este repositorio:
   ```bash
   git clone https://github.com/YonyChaparro/EXAMEN-DESARROLLO.git

2. Entrar al directorio del proyecto:
   cd EXAMEN-DESARROLLO
   ```
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Iniciar el servidor y frontend en el mismo puerto:
   ```bash
   node server.js
   ```
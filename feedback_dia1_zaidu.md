# Feedback Día 1 - PRE-SAID
**Estudiante:** Zaidu

1. **¿Gemini CLI fue fácil de instalar? ¿Problemas?**
   - Sí, la instalación global con npm (`npm install -g @google/gemini-cli`) fue directa. El único punto de atención es asegurar que el directorio de binarios globales de npm esté en el PATH del sistema operativo (en Windows se configuró correctamente de forma automática).
2. **¿Cursor fue fácil de configurar?**
   - Sí, la importación de configuraciones desde VS Code y el inicio del trial Pro es intuitivo. Usar el modo `Agent` (Ctrl + L) facilita la ejecución autónoma de tareas de creación y refactorización.
3. **¿El prompt para Platos fue claro? ¿Qué cambiarían?**
   - El prompt es sumamente claro. Define perfectamente la entidad, los requisitos del DTO con validaciones, el CRUD en el servicio y los endpoints REST en el controlador. No cambiaría nada esencial, tal vez explicitar la base de datos preferida para desarrollo (SQLite) desde el inicio para evitar la descarga de drivers PostgreSQL si no se van a utilizar temporalmente.
4. **¿Las predicciones ayudaron a evaluar el output?**
   - Sí. Escribir las predicciones antes del output de la IA fuerza al programador (Navigator) a pensar de antemano la arquitectura de la aplicación y a no aceptar archivos basura que el generador inyecte sin necesidad.
5. **¿Qué fue lo más difícil? ¿Tiempo total?**
   - Lo más complejo fue resolver la discrepancia de tipos de base de datos en la versión instalada de TypeORM, que requirió cambiar el driver genérico `sqlite` a `better-sqlite3`. Tiempo total aproximado: 15-20 minutos de ejecución y configuración.
6. **¿Qué debería explicar mejor este documento?**
   - El documento guía del Día 1 está excelente. Podría tener una pequeña nota advirtiendo que, en ciertas versiones de TypeORM/Node en Windows, es posible que el driver `"sqlite"` requiera `"better-sqlite3"` para levantarse limpiamente sin errores de drivers faltantes.

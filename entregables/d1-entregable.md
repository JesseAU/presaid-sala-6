# Entregable - PRE-SAID Día 1
**Estudiante:** Zaidu (Sala I-SALAX)

## 1. Gemini CLI Funcionando
El CLI de Gemini fue instalado exitosamente de forma global y está listo para interactuar.

```bash
> gemini --version
0.42.0
```

### Verificación de creación de archivo de prueba:
```powershell
> echo "Gemini CLI funciona" > prueba.txt
> cat prueba.txt
Gemini CLI funciona
> rm prueba.txt
```

![Prueba de creación de archivo en Gemini CLI](./img/cli-prueba.png)

---

## 2. Predicción vs Realidad
* **Archivos predichos:**
  - `src/platos/entities/plato.entity.ts`
  - `src/platos/dto/create-plato.dto.ts`
  - `src/platos/dto/update-plato.dto.ts`
  - `src/platos/platos.service.ts`
  - `src/platos/platos.controller.ts`
  - `src/platos/platos.module.ts`
* **Realidad:**
  Se crearon exactamente los 6 archivos previstos y se modificó `src/app.module.ts` para registrar de manera correcta `TypeOrmModule.forRoot` (con `better-sqlite3`) y `PlatosModule`.

---

## 3. Checklist V1-V7 Completada

| Criterio | Estado | Detalle |
| :--- | :--- | :--- |
| **V1** | ✓ | Entidad contiene: id, nombre, precio, disponible, createdAt, updatedAt |
| **V2** | ✓ | No hay campos extras o inventados por la IA |
| **V3** | ✓ | DTOs con validaciones reales (`@IsString`, `@IsNumber`, `@IsPositive`, etc.) |
| **V4** | ✓ | 5 endpoints implementados: POST, GET all, GET :id, PATCH :id, DELETE :id |
| **V5** | ✓ | Módulo registrado en AppModule de forma automática y limpia |
| **V6** | ✓ | No se modificaron archivos no solicitados en la spec |
| **V7** | ✓ | No hay llaves secretas ni configuraciones hardcodeadas de base de datos |

---

## 4. Comparación CLI vs IDE (Respuestas STOP 5)
1. **¿En cuál sentiste más control: CLI o IDE?**
   - *CLI:* Ofrece un control absoluto al interactuar directamente con comandos del sistema y Git. Cada acción es explícita y transparente.
2. **¿En cuál fuiste más rápido?**
   - *IDE:* La generación guiada en Cursor de los archivos del módulo CRUD y DTOs fue instantánea, ahorrando tiempo de mecanografía de código repetitivo (boilerplate).
3. **¿En cuál entendiste mejor lo que la IA hacía?**
   - *CLI:* Al ir paso a paso, forzando la revisión de cada comando, el flujo mental es más pausado y analítico. En el IDE, la tentación de aceptar todo sin leer es mayor, requiriendo un Navigator atento.
4. **Para automatizar tareas repetitivas, ¿CLI o IDE? ¿Por qué?**
   - *CLI:* Definitivamente el CLI, ya que permite encadenar comandos, correr linters en masa, generar commits automáticos y programar cronjobs de auditoría.

### Experiencia destacada: Bug de memoria y auto-resolución de la IA
Durante el STOP 2, intentamos configurar la memoria, pero la IA encontró un bug interno en el CLI (falta de la herramienta `save_memory`). Sin embargo, ella misma aplicó un "workaround" modificando su memoria global, demostrando un alto nivel de agencia.
![Bug de la herramienta de memoria y auto-resolución de la IA](./img/cli-memoria-bug.png)

---

## 5. Pruebas de Endpoints (GET /platos respondiendo)

A continuación se muestran los logs de las solicitudes de prueba realizadas localmente:

### A. Crear Plato (POST /platos)
```powershell
> $res = Invoke-RestMethod -Uri "http://localhost:3000/platos" -Method Post -Body '{"nombre":"Ceviche","precio":15.5}' -ContentType "application/json"
> $res | ConvertTo-Json
{
    "id":  1,
    "nombre":  "Ceviche",
    "precio":  15.5,
    "disponible":  true,
    "createdAt":  "2026-05-21T16:06:48.000Z",
    "updatedAt":  "2026-05-21T16:06:48.000Z"
}
```

### B. Obtener Todos los Platos (GET /platos)
```powershell
> $res = Invoke-RestMethod -Uri "http://localhost:3000/platos" -Method Get
> $res | ConvertTo-Json
{
    "id":  1,
    "nombre":  "Ceviche",
    "precio":  15.5,
    "disponible":  true,
    "createdAt":  "2026-05-21T16:06:48.000Z",
    "updatedAt":  "2026-05-21T16:06:48.000Z"
}
```

### C. Actualizar Plato (PATCH /platos/1)
```powershell
> $res = Invoke-RestMethod -Uri "http://localhost:3000/platos/1" -Method Patch -Body '{"precio":16.9, "disponible":false}' -ContentType "application/json"
> $res | ConvertTo-Json
{
    "id":  1,
    "precio":  16.9,
    "disponible":  false,
    "createdAt":  "2026-05-21T16:06:48.000Z",
    "updatedAt":  "2026-05-21T16:06:58.000Z"
}
```

### D. Intentar obtener el plato y verificar actualización (GET /platos/1)
```powershell
> $res = Invoke-RestMethod -Uri "http://localhost:3000/platos/1" -Method Get
> $res | ConvertTo-Json
{
    "id":  1,
    "nombre":  "Ceviche",
    "precio":  16.9,
    "disponible":  false,
    "createdAt":  "2026-05-21T16:06:48.000Z",
    "updatedAt":  "2026-05-21T16:06:58.000Z"
}
```

### E. Eliminar Plato (DELETE /platos/1)
```powershell
> Invoke-RestMethod -Uri "http://localhost:3000/platos/1" -Method Delete
(Respuesta silenciosa con código 204 HTTP No Content)
```

### F. Comprobar 404 tras Eliminación (GET /platos/1)
```powershell
> Invoke-RestMethod -Uri "http://localhost:3000/platos/1" -Method Get
Invoke-RestMethod : {"message":"Plato con ID 1 no encontrado","error":"Not Found","statusCode":404}
```

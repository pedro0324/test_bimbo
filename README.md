# 🚀 Portal Administrativo Angular (Tema Bimbo)

Este proyecto es una aplicación web administrativa desarrollada con **Angular 17+** y estilizada con **Tailwind CSS** y la librería de componentes **DaisyUI**. Implementa un CRUD completo de usuarios utilizando datos simulados cargados en `localStorage` desde una API externa (JSONPlaceholder) y maneja el estado de la aplicación de forma reactiva con **Signals**.

---

## 🛠️ Tecnologías Clave

- **Framework:** Angular 17+ (con Signals)
- **Estilos:** Tailwind CSS & DaisyUI (Tema Personalizado "Bimbo")
- **Estado:** Angular Signals y RxJS (`BehaviorSubject` para DataService)
- **Formularios:** Angular Reactive Forms (con validadores personalizados)
- **Internacionalización (i18n):** `ngx-translate/core`

---

## 🎨 Funcionalidades Destacadas

### 👤 Gestión de Usuarios (CRUD Reactivo)

- **Listado Dinámico:** La tabla de usuarios se actualiza **automáticamente** (reactivamente) al recibir cambios del `DataService` (altas, ediciones, eliminaciones) gracias a la implementación de `BehaviorSubject`.
- **Edición en Modal:** Al hacer clic en una fila (solo usuarios con rol `"manager"`), se abre un modal de DaisyUI que **reutiliza el mismo formulario reactivo** (`FormUserComponent`), garantizando la consistencia de las validaciones.
- **Control de Acceso (RBAC):** Las acciones de edición (`(click)`) y el cursor de puntero están condicionados al rol `"manager"`.

### 📞 Validaciones y Formato de Teléfono

- **Limpieza Inteligente:** Se utiliza una utilidad en `FormUtils` para limpiar el campo `phone`, eliminando todos los caracteres no numéricos (guiones, espacios, 'x').
- **Validación Estricta:** Un **validador personalizado** (`requiredLength(10)`) valida que el número limpio tenga **exactamente 10 dígitos**.
- **Pipe de Formato:** Un _pipe_ personalizado (`phoneFormat`) muestra el número limpio en el formato legible **`+52-XX-XX-XX-XX-XX`** en la interfaz.

### ✨ Destacados y Filtrado

- **Usuarios Destacados:** Capacidad de marcar/desmarcar usuarios como "Destacados" (`isFeatured`) y listarlos en una página separada usando el

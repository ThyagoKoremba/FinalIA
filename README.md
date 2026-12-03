# Inventario Maker

Aplicación del Laboratorio de Innovación Maker. Usa Laravel 13, Inertia, React y MySQL.

## Preparación en Windows

Requiere PHP 8.3 con `pdo_mysql`, Composer, Node.js 22.12 o superior y MySQL. Si usás Laragon, iniciá MySQL desde su panel.

Creá la base con MySQL antes de migrar.

```sql
CREATE DATABASE IF NOT EXISTS final_ia CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

En la raíz del proyecto, instalá las dependencias y prepará la configuración local.

```powershell
composer install
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
    php artisan key:generate
}
```

El archivo `.env` apunta a `final_ia` en `127.0.0.1:3306`. Ajustá `DB_USERNAME` y `DB_PASSWORD` a tu instalación. Después ejecutá lo siguiente.

```powershell
php artisan migrate
npm.cmd install
npm.cmd run build
php artisan serve
```

Abrí [la aplicación local](http://127.0.0.1:8000). Para trabajar con recarga del frontend, ejecutá `npm.cmd run dev` en otra terminal con Laravel en ejecución.

El [plan del proyecto](Plan_Inventario_Maker.md) documenta el alcance del CRUD.

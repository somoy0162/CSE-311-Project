# GarmentTrack — Database Management Web UI

Web-based database management UI for **CSE311L: Database Systems Lab** (`garmenttrack.sql`), built with **HTML**, **Tailwind CSS**, **JavaScript**, and **PHP (PDO MySQL)**.

It supports **two modes** in one repository:
1. **GitHub Pages Live Mode (`index.html`)** — Runs directly on `github.io` with zero backend required (uses browser `localStorage` pre-seeded with the exact sample data, constraints, triggers, and computed views from `garmenttrack.sql`).
2. **PHP + MySQL Backend Mode (`index.php`)** — Connects directly to a live MySQL / MariaDB database using PHP PDO for local / offline lab review.

## Features

- **Dashboard**: Live KPIs, order progress (`v_order_progress`), delay risk alerts (`v_orders_at_risk`), line performance (`v_line_performance`), and top QC defects.
- **View All 10 Tables & 4 SQL Views**:
  - Tables (full CRUD): `buyer`, `production_line`, `defect_type`, `orders`, `style`, `line_assignment`, `production_log`, `quality_check`, `qc_defect`, `shipment`
  - Views (read-only): `v_order_progress`, `v_orders_at_risk`, `v_line_performance`, `v_shipment_summary`
- **Search & Sort**: Search across columns (including joined foreign-key labels) and sort ascending/descending by any column.
- **Insert / Modify / Delete**:
  - Dynamic forms with foreign-key dropdowns, enum selectors, date pickers, and numeric validation.
  - Inline QC quantity balance helper for `quality_check` (`passed_qty + rejected_qty = inspected_qty`).
  - Enforces SQL `UNIQUE`, `CHECK`, `ON DELETE RESTRICT` / `CASCADE` foreign keys, and `shipment` triggers (`trg_shipment_before_insert` / `trg_shipment_after_insert`).

## Deploying to GitHub Pages (`github.io`)

1. Push this entire folder to your GitHub repository (`main` branch).
2. Open your repository on GitHub → **Settings → Pages**.
3. Under **Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
4. Click **Save**. Within ~1 minute, your live UI will be accessible at `https://<your-username>.github.io/<repo-name>/`.

## Running with Live PHP + MySQL Locally (VS Code / XAMPP)

1. Start **MySQL** in **XAMPP Control Panel**.
2. Open the project folder in **VS Code**, open the terminal (``Ctrl + ` ``), and run:
   ```powershell
   C:\xampp\php\php.exe -S localhost:8080
   ```
   *(Or `php -S localhost:8080` if PHP is in your system PATH.)*
3. Open **`http://localhost:8080/index.php`** in your browser.
4. On first run, click **Import / Reset garmenttrack.sql Now** to create the `garmenttrack` database and load all tables, sample data, views, and triggers.

## Database Configuration (`config/db.php`)

Defaults:
- Host: `127.0.0.1` | Port: `3306` | Database: `garmenttrack` | User: `root` | Password: *(empty)*

To override without editing `config/db.php`, create `config/db.local.php`:
```php
<?php
return [
    'host'     => '127.0.0.1',
    'port'     => '3306',
    'dbname'   => 'garmenttrack',
    'username' => 'root',
    'password' => 'your_password',
];
```

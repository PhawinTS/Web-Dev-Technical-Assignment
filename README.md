# e-Customs Service (Modern Web App)

This is a modern web application for managing Importer/Exporter Company Data, migrated from a legacy desktop application.

## 🛠 Tech Stack
-   **Framework**: Next.js 15 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS v4
-   **Icons**: Lucide React

## 🚀 Features
-   **Company List (Dashboard)**:
    -   View list of companies.
    -   Search by Company Name or Tax ID.
    -   Pagination UI (Visual only).
    -   Delete company (Mock action).
-   **Company Form (Add/Edit)**:
    -   Modern grid layout form.
    -   Auto-uppercase for English names.
    -   Validation for required fields.
    -   Address and Contact grouping.
    -   Checkbox options.
-   **Mock Data**:
    -   CRUD operations simulated in memory (state resets on refresh, but Edit works via ID lookup).

## 📂 Project Structure
-   `app/`: Pages and Layouts (App Router).
-   `components/`: Reusable UI components and Business components (CompanyTable, CompanyForm).
-   `data/`: Mock data.
-   `types/`: TypeScript definitions.
-   `lib/`: Utilities.

## 🏃‍♂️ How to Run

1.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Open Browser**:
    Visit [http://localhost:3000](http://localhost:3000)

## 📝 Design Decisions
-   **Clean UI**: Used a clean, whitespace-generous design to replace the cluttered legacy UI.
-   **Responsive**: The table and form are responsive (stacking on mobile).
-   **Type Safety**: Full TypeScript interfaces for Company data.

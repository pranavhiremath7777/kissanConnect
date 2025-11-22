# How to Get Your MongoDB Connection String

Follow these steps to get your free MongoDB database URL:

1.  **Create an Account**
    *   Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register).
    *   Sign up for a free account (you can use Google Sign-in).

2.  **Create a Cluster**
    *   After logging in, click **+ Create**.
    *   Select the **M0 Free** tier (it's free forever).
    *   Choose a provider (AWS is fine) and a region close to you (e.g., Mumbai).
    *   Click **Create Deployment**.

3.  **Create a Database User**
    *   You will be asked to set up a "Database User".
    *   **Username:** `admin` (or anything you like).
    *   **Password:** Create a strong password and **COPY IT** (you will need it later).
    *   Click **Create Database User**.

4.  **Network Access**
    *   Go to "Network Access" in the sidebar.
    *   Click **+ Add IP Address**.
    *   Select **Allow Access from Anywhere** (0.0.0.0/0).
    *   Click **Confirm**.

5.  **Get the Connection String**
    *   Go back to "Database" in the sidebar.
    *   Click **Connect** on your cluster.
    *   Select **Drivers**.
    *   You will see a string like this:
        `mongodb+srv://admin:<password>@cluster0.example.mongodb.net/?retryWrites=true&w=majority`
    *   **Copy this string.**

6.  **Add to Your Project**
    *   Create a file named `.env.local` in your project folder.
    *   Paste the string like this (replace `<password>` with your actual password):
        ```env
        MONGODB_URI=mongodb+srv://admin:myRealPassword123@cluster0.example.mongodb.net/krishi-direct
        ```

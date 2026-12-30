# 🗝️ FindIt – Lost and Found Tracker

A web-based Lost and Found Tracker that helps users report missing belongings, browse reported items, and connect with people who may have found or lost them.

FindIt is built using **HTML, CSS, Bootstrap, JavaScript, and Supabase**. It demonstrates frontend development, user authentication, database operations, and cloud-based image storage.

> **Project Status:** Actively developed as a learning project. Core reporting, browsing, authentication, and image-upload functionality have been implemented. Some features and workflows are still under development.

---

## 📌 About the Project

Losing personal belongings can be frustrating. FindIt aims to provide a centralized platform where users can report lost belongings, post items they have found, and browse existing reports.

The application allows users to create accounts, manage their sessions, submit item reports, upload images, and explore reported belongings.

The project focuses on developing practical skills in frontend development, asynchronous JavaScript, authentication, database integration, and cloud storage.

---

## ✨ Features

### ✅ Implemented Features

- **User Registration:** Create an account using the signup page.
- **User Login:** Authenticate using registered email and password.
- **Google Authentication:** Google OAuth sign-in integration through Supabase.
- **Dashboard:** Access the main application interface after authentication.
- **Report Lost Items:** Submit reports for belongings that have been lost.
- **Report Found Items:** Post information about belongings that have been found.
- **Item Categories:** Classify reported items using categories.
- **Item Descriptions:** Provide additional information about reported belongings.
- **Image Upload:** Upload item photographs using Supabase Storage.
- **Unique Image Paths:** Generate unique storage filenames to avoid filename conflicts.
- **Browse Items:** View items reported by users.
- **Search Functionality:** Search for items using their names.
- **Item Filtering:** Filter listings based on LOST and FOUND types.
- **Item Details:** View additional information through Bootstrap modals.
- **Default Item Image:** Display a placeholder image when an item has no uploaded photograph.
- **Claim Submission:** Submit claim requests with a description of ownership.
- **Database Integration:** Store and retrieve item and claim information using Supabase.
- **My Reports:** View claim requests associated with items reported by the logged-in user.
- **Responsive Interface:** Build layouts using Bootstrap 5.3.3.
- **Dynamic UI:** Generate item cards and interact with page elements using JavaScript DOM manipulation.
- **User Logout:** Sign out through Supabase authentication.

### 🚧 Pending Features and Improvements

- **Remember Me:** Implement the Remember Me option during login.
- **Forgot Password:** Add password recovery functionality.
- **Contact Reporter:** Complete the workflow for contacting users who reported LOST items.
- **Claim Workflow:** Further refine claim submission and reporter-side request management.
- **Email Verification:** Enable and configure email confirmation.
- **Testing:** Perform more extensive end-to-end testing.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Custom styling |
| Bootstrap 5.3.3 | Responsive layouts and UI components |
| JavaScript | Application functionality and DOM manipulation |
| Supabase Auth | User authentication |
| Supabase Database | Storing and retrieving application records |
| Supabase Storage | Uploading and retrieving item images |
| Git | Version control |
| GitHub | Source code hosting |

---

## 🏗️ Application Architecture

FindIt uses a frontend-to-Supabase architecture without a separately developed backend server.

**Application flow:**

1. Users access the application through the browser.
2. HTML, CSS, Bootstrap, and JavaScript provide the interface and application logic.
3. Supabase Authentication handles user registration, login, and sessions.
4. Supabase Database stores user profiles, item reports, and claim requests.
5. Supabase Storage stores uploaded item images.
6. JavaScript retrieves database records and dynamically updates the interface.

The application communicates directly with Supabase using the Supabase JavaScript client.

---

## 📂 Project Structure

```text
FindIt-Lost-and-Found-Tracker/
│
├── index.html
├── signin.html
├── signup.html
├── dashboard.html
├── browseitems.html
├── myreports.html
│
├── styles1.css
├── styles2.css
├── styles3.css
├── styles4.css
├── styles5.css
│
├── script1.js
├── script2.js
├── script3.js
├── script4.js
├── script5.js
│
├── favicon-brasskey.svg
├── no-image.png
│
├── README.md
└── LICENSE
```

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/S-Vikram2008/FindIt-Lost-and-Found-Tracker.git
```

### 2. Navigate to the Project

```bash
cd FindIt-Lost-and-Found-Tracker
```

### 3. Open the Project

Open the project folder in Visual Studio Code.

Use the **Live Server** extension to launch the application locally.

Open the local application URL:

```text
http://127.0.0.1:5500/index.html
```

A working Supabase configuration is required for authentication, database operations, and image storage.

---

## ⚙️ Supabase Configuration

FindIt uses Supabase for authentication, database management, and image storage.

To configure the application with your own Supabase project:

1. Create a project at [Supabase](https://supabase.com/).
2. Configure the required database tables, including user profiles, items, and claims.
3. Configure appropriate Row Level Security (RLS) policies.
4. Create a Storage bucket named `item-images`.
5. Configure the required Storage policies.
6. Enable the authentication providers you intend to use.
7. Update the Supabase project URL and publishable key in the JavaScript files.
8. Configure the appropriate authentication redirect URLs.

**Security Note:** Never expose your Supabase `service_role` key in frontend code. Use the publishable key with appropriate database and Storage security policies.

---

## ⚠️ Limitations

FindIt is primarily a learning project and is not intended for production use.

### 1. Email Verification

Email confirmation is not currently enabled.

### 2. Authentication Enhancements

Remember Me and Forgot Password functionality are not yet implemented.

### 3. Contact Workflow

The Contact Reporter functionality for LOST items requires further development.

### 4. Security Configuration

Database and Storage access depend on correctly configured Supabase Row Level Security policies.

### 5. Limited Testing

The application has been developed and tested as a learning project. It may contain bugs or unexpected behavior.

### 6. No Dedicated Backend Server

The application communicates directly with Supabase rather than using a separately developed backend server.

### 7. No Guaranteed Recovery

FindIt provides a platform for reporting and browsing belongings but cannot guarantee that lost items will be recovered.

---

## 🔐 Privacy and Security Notice

- Do not submit passwords, financial information, identification documents, or other sensitive information through the application.
- Use test accounts and non-sensitive demonstration data.
- Do not publish secret API keys or service-role credentials.
- Configure RLS policies to restrict unauthorized database access.
- Configure Storage policies according to the application's image-access requirements.

---

## 🎯 Learning Objectives

This project provided practical experience with:

- HTML page structure and CSS styling.
- Responsive web design using Bootstrap.
- JavaScript functions, events, and DOM manipulation.
- Form handling and input validation.
- Asynchronous JavaScript using `async` and `await`.
- Supabase Authentication and session management.
- Database operations using the Supabase JavaScript client.
- Cloud image uploads using Supabase Storage.
- Dynamic retrieval and display of database records.
- Working with UUIDs and user authentication IDs.
- Git and GitHub version control.
- Integrating frontend applications with a Backend-as-a-Service platform.

---

## 🔮 Future Improvements

- Implement Remember Me functionality.
- Add Forgot Password functionality.
- Enable email verification.
- Complete the Contact Reporter workflow.
- Improve claim request management.
- Strengthen database and Storage security policies.
- Add improved loading indicators and error handling.
- Improve accessibility and mobile responsiveness.
- Add notifications for important item-related updates.
- Perform comprehensive application testing.

---

## 👨‍💻 Author

**S. Vikram**

B.Tech – Information Technology

GitHub: [@S-Vikram2008](https://github.com/S-Vikram2008)

**Repository:** [FindIt – Lost and Found Tracker](https://github.com/S-Vikram2008/FindIt-Lost-and-Found-Tracker)

---

## 📄 License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for details.

---

## ⭐ Acknowledgement

FindIt was developed as a learning project to explore frontend web development, JavaScript, authentication, database integration, and cloud storage using Supabase.

Thank you for visiting the repository!

# 🗝️ FindIt – Lost and Found Tracker

A beginner-level web application built to help users report, browse, and find lost or found belongings.

FindIt provides a simple platform where users can submit information about lost and found items and browse reported items. The application uses **HTML, CSS, Bootstrap, JavaScript, and Supabase**.

> **Project Status:** Beginner-level project developed for learning and practice. Some features are still under development. This application is not intended for production use.

---

## 📌 About the Project

Losing personal belongings can be frustrating. FindIt is a simple Lost and Found Tracker created to demonstrate how a web application can help users report missing belongings and discover items reported by others.

The project focuses on learning frontend web development, JavaScript functionality, authentication, database integration, and working with a backend-as-a-service platform.

---

## ✨ Features

### ✅ Implemented Features

- **User Registration:** Create an account using the signup page.
- **User Login:** Log in using registered credentials.
- **Google Authentication:** Google sign-in functionality is included and requires appropriate Supabase and Google OAuth configuration.
- **Dashboard:** Access the main application interface after logging in.
- **Report Items:** Submit reports for lost and found belongings.
- **Browse Items:** View items reported through the application.
- **Search Functionality:** Search through available item listings.
- **Item Filtering:** Filter reported items based on their LOST or FOUND status.
- **Item Details:** View additional information about reported items.
- **Image Upload:** Upload images of lost and found belongings using Supabase Storage.
- **Default Item Image:** Display a default placeholder image when an item is reported without an uploaded image.
- **Responsive Interface:** Uses Bootstrap to provide a responsive layout.
- **Database Integration:** Uses Supabase to store and retrieve application data.
- **Dynamic UI:** Uses JavaScript DOM manipulation to generate item cards and interact with Bootstrap components.

### 🚧 Pending Features

The following features are planned for future development:

- **Remember Me:** Implement a Remember Me option during login.
- **Forgot Password:** Add password recovery functionality.
- **Claim Management:** Implement complete claim submission and management using Supabase.
  - Store submitted claims in the database.
  - Allow item reporters to view incoming claims.
  - Allow reporters to accept or reject claim requests.
  - Associate claims with the corresponding users and reported items.

**Note:** The Claim interface is currently implemented as a UI prototype. The success message is for demonstration purposes; claim requests are not yet stored in the database.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Custom styling |
| Bootstrap 5.3.3 | Responsive layout and UI components |
| JavaScript | Application functionality and DOM manipulation |
| Supabase | Authentication, database management, and file storage |
| Git | Version control |
| GitHub | Source code hosting |

---

## 📂 Project Structure

```text
FindIt-Lost-and-Found-Tracker/
│
├── signin.html
├── signup.html
├── dashboard.html
├── browseitems.html
│
├── styles1.css
├── styles2.css
├── styles3.css
├── styles4.css
│
├── script1.js
├── script2.js
├── script3.js
├── script4.js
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

Open a terminal and run:

```bash
git clone https://github.com/S-Vikram2008/FindIt-Lost-and-Found-Tracker.git
```

### 2. Open the Project

Navigate to the downloaded project folder:

```bash
cd FindIt-Lost-and-Found-Tracker
```

### 3. Run the Application

Open the project folder in Visual Studio Code.

You can use the **Live Server** extension to launch the application locally.

Open:

```text
http://127.0.0.1:5500/signin.html
```

The application requires a working Supabase configuration to use its authentication, database, and image storage features.

---

## ⚙️ Supabase Configuration

FindIt uses Supabase for authentication, database operations, and image storage.

To run the application with your own Supabase project:

1. Create a project in [Supabase](https://supabase.com/).
2. Configure the required database tables.
3. Configure the required Row Level Security (RLS) policies.
4. Create and configure a Storage bucket for item images.
5. Enable the authentication providers you intend to use.
6. Update the Supabase project URL and publishable key in the JavaScript files.
7. Configure the appropriate authentication redirect URLs.

**Important:** The Supabase database schema, Storage configuration, and security policies must match the queries and operations used by the application. Incorrect configuration may cause authentication, database, or image upload operations to fail.

Never expose your Supabase `service_role` key in frontend code. Only use the publishable key in the browser, with appropriate RLS policies enabled.

---

## ⚠️ Limitations

FindIt is a beginner-level project and has several limitations.

### 1. Email Verification Is Not Enabled

Email confirmation is currently not enabled for registration.

- Email ownership is not verified.
- Account recovery and email-based verification should not be assumed to work.
- Use test accounts and non-sensitive demonstration data.

### 2. Pending Authentication Features

Remember Me and Forgot Password functionality have not yet been implemented.

### 3. Claim Management Is Incomplete

The claim interface currently displays a demonstration success message. Actual claim submission, database storage, and reporter-side claim management are pending.

### 4. Not a Production-Ready Application

This project was developed primarily for learning purposes.

It has not undergone professional security auditing, extensive testing, or production-level optimization.

### 5. Database and Security Limitations

The application relies on Supabase database configuration, Storage configuration, and Row Level Security policies.

Incorrect or incomplete policies may result in unauthorized access or failed database and storage operations. The project should not be used to store sensitive personal information.

### 6. No Guaranteed Recovery of Lost Belongings

FindIt only provides a platform for reporting and browsing items. It cannot guarantee that a lost item will be found or returned to its owner.

### 7. Limited Testing

The application has been developed and tested as a learning project. It may contain bugs, unexpected behavior, or compatibility issues.

### 8. No Dedicated Backend Server

The application uses Supabase directly from the frontend instead of a separately developed backend server.

---

## 🔐 Privacy and Security Notice

- Do not submit passwords, financial information, identification documents, or other sensitive information through the application.
- Use test accounts and non-sensitive demonstration data.
- Do not assume that email addresses or other submitted information are verified.
- Database and Storage access depend on the configured Supabase security policies.
- Do not publish secret API keys or service-role credentials.

---

## 🎯 Learning Objectives

This project helped demonstrate and practise:

- Structuring web pages using HTML.
- Styling interfaces using CSS.
- Building responsive layouts with Bootstrap.
- JavaScript functions, events, and DOM manipulation.
- Form handling and input validation.
- Asynchronous JavaScript using `async` and `await`.
- Integrating Supabase authentication.
- Performing database operations using Supabase.
- Uploading and retrieving images using Supabase Storage.
- Using Git and GitHub for version control and project management.
- Organizing a web project into separate HTML, CSS, and JavaScript files.
- Working with Bootstrap components such as modals, forms, and navigation bars.

---

## 🔮 Future Improvements

Planned improvements for future versions include:

- Enable email verification.
- Implement Remember Me functionality.
- Implement Forgot Password functionality.
- Complete claim submission and management.
- Allow reporters to accept or reject claim requests.
- Improve authentication and account management.
- Add more advanced search and filtering options.
- Improve database security and access control.
- Add better error handling and loading indicators.
- Improve mobile responsiveness and accessibility.
- Add notifications for item-related updates.
- Perform more extensive testing.

---

## 👨‍💻 Author

**S. Vikram**

B.Tech – Information Technology

GitHub: [@S-Vikram2008](https://github.com/S-Vikram2008)

---

## 📄 License

This project is licensed under the **MIT License**.

You are free to use, copy, modify, distribute, and adapt this project, subject to the terms of the license.

See the [LICENSE](LICENSE) file for the complete license text.

---

## ⭐ Acknowledgement

FindIt was developed as a beginner-level web development project to explore frontend technologies and backend integration using Supabase.

Thank you for visiting the repository!

If you find this project useful for learning, feel free to explore the source code.

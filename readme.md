# 🗝️ FindIt – Lost and Found Tracker

A web-based **Lost and Found Tracker** that helps users report missing belongings, browse reported items, and submit claim requests.

FindIt is built using **HTML, CSS, Bootstrap, JavaScript, and Supabase**. It demonstrates frontend development, user authentication, asynchronous JavaScript, database operations, and cloud-based image storage.

**Project Status:** Actively developed as a learning project.

---

## 📌 About the Project

Losing personal belongings can be frustrating. FindIt aims to provide a centralized platform where users can report lost belongings, post items they have found, and browse existing reports.

Users can create accounts, authenticate, manage their sessions, submit item reports, upload photographs, and explore reported belongings.

The project focuses on developing practical skills in frontend development, JavaScript programming, authentication, database integration, and cloud storage.

## ✨ Features

### ✅ Implemented Features

**Authentication**
- User registration using email and password.
- User login using registered credentials.
- Google OAuth authentication through Supabase.
- User session management.
- User logout functionality.

**Dashboard**
- Display total reported items.
- Separate LOST and FOUND item statistics.
- Display recently reported items.
- Display item images and placeholder images.
- Display reporter usernames.
- Dynamically generate item cards using JavaScript.

**Item Reporting**
- Report LOST belongings.
- Report FOUND belongings.
- Add item names and categories.
- Provide item descriptions and locations.
- Upload item photographs.
- Generate unique image paths using UUIDs.
- Store image paths in Supabase Database.

**Browse Items**
- Browse reported belongings.
- Search for items by name.
- Filter listings by LOST and FOUND types.
- View additional item information through Bootstrap modals.
- Display item locations, dates, and reporter information.

**Claim Management**
- Submit claim requests for reported items.
- Provide descriptions as proof of ownership.
- Retrieve claimant and reporter information.
- Prevent users from claiming their own reported items.
- Store claim requests in Supabase Database.
- View claim requests associated with reported items through My Reports.
- Manage claim requests through the reporter-side interface.

**Database and Storage**
- Store user profiles and item information.
- Retrieve database records dynamically.
- Store and retrieve claim information.
- Upload and retrieve images using Supabase Storage.

**User Interface**
- Responsive layouts using Bootstrap 5.3.3.
- Dynamic DOM manipulation.
- Form validation.
- Bootstrap modals and interactive components.
- Loading indicators and error messages.

### 🚧 Pending Features and Improvements

- Remember Me and Forgot Password functionality.
- Refine claim management and status updates.
- Enable email verification.
- Add notifications for claim updates.
- Improve error handling and application testing.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Custom styling |
| Bootstrap 5.3.3 | Responsive layouts and UI components |
| JavaScript | Application logic and DOM manipulation |
| Supabase Auth | User authentication |
| Supabase Database | Storing and retrieving application records |
| Supabase Storage | Cloud-based image storage |
| Git | Version control |
| GitHub | Source code hosting |

## 🏗️ Application Architecture

FindIt follows a **frontend-to-Supabase architecture** without a separately developed backend server.

### Application Flow

1. Users access the application through a web browser.
2. HTML, CSS, Bootstrap, and JavaScript provide the application interface.
3. Supabase Authentication handles registration, login, and sessions.
4. Supabase Database stores user profiles, item reports, and claim requests.
5. Supabase Storage stores uploaded item photographs.
6. JavaScript communicates with Supabase through the Supabase JavaScript client.
7. Retrieved database records are dynamically displayed using JavaScript DOM manipulation.

### Architecture Overview

```text
              USER
                |
                v
        WEB APPLICATION
                |
      HTML + CSS + Bootstrap
                |
           JavaScript
                |
                v
             SUPABASE
                |
       +--------+--------+
       |        |        |
       v        v        v
     Auth    Database  Storage
       |        |        |
       v        v        v
    Sessions  Records  Item Images
```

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
├── myclaims.html
│
├── styles1.css
├── styles2.css
├── styles3.css
├── styles4.css
├── styles5.css
├── styles6.css
│
├── script1.js
├── script2.js
├── script3.js
├── script4.js
├── script5.js
├── script6.js
│
├── favicon-brasskey.svg
├── no-image.png
│
├── README.md
└── LICENSE
```

*Adjust the structure if your repository contains different filenames or additional assets.*

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/S-Vikram2008/FindIt-Lost-and-Found-Tracker.git
```

### 2. Navigate to the Project Directory

```bash
cd FindIt-Lost-and-Found-Tracker
```

### 3. Open the Project

Open the project folder in Visual Studio Code.

Install and use the **Live Server** extension to launch the application locally.

Open:

```text
http://127.0.0.1:5500/index.html
```

A working Supabase configuration is required for authentication, database operations, and image storage.

## ⚙️ Supabase Configuration

FindIt uses Supabase as its Backend-as-a-Service (BaaS) platform.

To configure the application using your own Supabase project:

1. Create a project at [Supabase](https://supabase.com/).
2. Configure the required database tables:
   - `users`
   - `items`
   - `claims`
3. Configure appropriate Row Level Security (RLS) policies.
4. Create a Storage bucket named `item-images`.
5. Configure the required Storage access policies.
6. Enable the authentication providers you intend to use.
7. Update the Supabase project URL and publishable key in the JavaScript files.
8. Configure the appropriate authentication redirect URLs.

**Security Note:** Never expose your Supabase `service_role` key in frontend code. Use the publishable key with appropriate database and Storage security policies.

## ⚠️ Limitations

FindIt is primarily a learning project and is not currently intended for production use.

1. **Email Verification:** Email confirmation is not currently configured.
2. **Authentication Enhancements:** Remember Me and Forgot Password functionality are pending.
3. **Claim Management:** Some claim-related workflows and notifications require further development.
4. **Security Configuration:** Database and Storage security depend on correctly configured RLS and access policies.
5. **Testing:** Additional end-to-end testing is required.
6. **No Dedicated Backend Server:** The application communicates directly with Supabase instead of using a separately developed backend server.
7. **No Guaranteed Recovery:** FindIt provides a platform for reporting and browsing belongings but cannot guarantee that lost items will be recovered.

## 🔐 Privacy and Security Notice

- Do not submit passwords, financial information, identification documents, or other sensitive information through the application.
- Use test accounts and non-sensitive demonstration data.
- Never publish secret API keys or service-role credentials.
- Configure RLS policies to prevent unauthorized database operations.
- Configure Storage policies according to the application's image-access requirements.
- Ensure personal information is only accessible to authorized users.

## 🎯 Learning Objectives

This project provides practical experience with:

- HTML page structure and CSS styling.
- Responsive web development using Bootstrap.
- JavaScript functions, events, and DOM manipulation.
- Form handling and input validation.
- Asynchronous JavaScript using `async` and `await`.
- Supabase Authentication and session management.
- Database operations using the Supabase JavaScript client.
- Cloud image uploads using Supabase Storage.
- Dynamic retrieval and display of database records.
- Working with UUIDs and authentication user IDs.
- Git and GitHub version control.
- Integrating frontend applications with a Backend-as-a-Service platform.

## 🔮 Future Improvements

- Implement Remember Me functionality.
- Add Forgot Password and password recovery.
- Enable email verification.
- Improve claim management and notifications.
- Strengthen database and Storage security policies.
- Improve loading indicators and error handling.
- Enhance accessibility and mobile responsiveness.
- Perform comprehensive application testing.

## 👨‍💻 Author

**S. Vikram**

B.Tech – Information Technology

GitHub: [@S-Vikram2008](https://github.com/S-Vikram2008)

Repository: [FindIt – Lost and Found Tracker](https://github.com/S-Vikram2008/FindIt-Lost-and-Found-Tracker)

## 📄 License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.

## ⭐ Acknowledgement

FindIt was developed as a learning project to explore frontend web development, JavaScript, authentication, database integration, and cloud storage using Supabase.

Thank you for visiting the repository!

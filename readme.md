# 🗝️ FindIt – Lost and Found Tracker

A web-based **Lost and Found Tracker** that provides a centralized platform for reporting missing belongings, posting found items, browsing existing reports, and submitting ownership claim requests.

FindIt is developed using **HTML5, CSS3, Bootstrap 5.3.3, JavaScript, and Supabase**. The application integrates frontend development with cloud-based authentication, database operations, and image storage.

> **Project Status:** Actively developed as a learning project. Core authentication, item reporting, browsing, image upload, claim submission, and soft deletion functionalities have been implemented.

---

## 📌 Table of Contents

1. [About the Project](#-about-the-project)
2. [Project Objectives](#-project-objectives)
3. Application Flow Screenshots
4. [Features](#-features)
5. [Application Screens and Functionalities](#-application-screens-and-functionalities)
6. [Application Workflow](#-application-workflow)
7. [Soft Deletion](#-soft-deletion)
8. [Claim Management Workflow](#-claim-management-workflow)
9. [Technologies Used](#-technologies-used)
10. [Application Architecture](#-application-architecture)
11. [Database Design](#-database-design)
12. [Project Structure](#-project-structure)
13. [Getting Started](#-getting-started)
14. [Supabase Configuration](#-supabase-configuration)
15. [Authentication and Security](#-authentication-and-security)
16. [Testing](#-testing)
17. [Current Limitations](#-current-limitations)
18. [Future Enhancements](#-future-enhancements)
19. [Learning Outcomes](#-learning-outcomes)
20. [Author](#-author)
21. [License](#-license)

---

## 📖 About the Project

Losing personal belongings or finding something that belongs to another person can be frustrating.

FindIt aims to simplify this process by providing a centralized web application where users can:

- Report belongings they have lost.
- Post information about items they have found.
- Browse recently reported items.
- Search for specific belongings.
- Filter reports based on LOST and FOUND categories.
- View detailed information about reported items.
- Submit claim requests by providing descriptions as proof of ownership.
- Manage their reported items and associated claim requests.

The application supports individual user accounts, allowing users to manage their own reports while browsing items submitted by other users.

FindIt is designed as a practical learning project that demonstrates how a frontend application can interact with a Backend-as-a-Service platform without developing a separate backend server.

---

## 🎯 Project Objectives

The primary objectives of FindIt are:

- Develop a responsive and interactive web application.
- Implement user registration and authentication.
- Integrate Google OAuth authentication.
- Understand asynchronous JavaScript and API communication.
- Perform database operations using Supabase.
- Implement user-specific data management.
- Integrate cloud-based image uploads.
- Implement item reporting and claim submission workflows.
- Understand soft deletion and ownership-based database operations.
- Apply Git and GitHub for project version control.

---
## Application Flow Screenshots

### 1. Sign Up and Sign In

#### Sign Up Page
![Sign Up Page](screenshots/signup-page.png)

#### Sign In Page
![Sign In Page](screenshots/signin-page.png)

#### Sign In Failed
![Sign In Failed](screenshots/signin-failed.png)

#### Sign In Success
![Sign In Success](screenshots/signin-success.png)

### 2. Dashboard

#### Dashboard
![Dashboard](screenshots/dashboard.png)

### 3. Reporting an Item

#### Report Form
![Report Form](screenshots/report-form.png)

#### Empty Field Validation
![Empty Field Validation](screenshots/report-form-empty-fields.png)

#### Filled Report Form
![Filled Report Form](screenshots/report-form-entered-values.png)

#### Report Confirmation
![Report Confirmation](screenshots/item-reported-confirmation.png)

#### Updated Dashboard
![Updated Dashboard](screenshots/dashboard-updated.png)

### 4. Browsing and Searching Items

#### Browse Items Page
![Browse Items Page](screenshots/browse-items-page.png)

#### Search by Item Name
![Search by Item Name](screenshots/browse-by-itemname.png)

#### Filter by Lost Items
![Filter by Lost Items](screenshots/browse-by-lost-items.png)

#### Filter by Found Items
![Filter by Found Items](screenshots/browse-by-found-items.png)

### 5. Claim Requests

#### Another User's View
![Another User's View](screenshots/other-user-pov.png)

#### No Claim Requests
![No Claim Requests](screenshots/empty-claim-request.png)

#### Sample Claim Request
![Sample Claim Request](screenshots/sample-claim-request.png)

#### Accepting a Claim
![Accepting a Claim](screenshots/accept-claim-request.png)

#### Finder's Email After Approval
![Finder's Email After Approval](screenshots/finder-emailid-claim-approval.png)

### 6. Managing Reports

#### My Reports Page
![My Reports Page](screenshots/my-reports-page.png)

#### Soft Delete Item
![Soft Delete Item](screenshots/soft-delete-item.png)


## ✨ Features

### 1. Authentication and User Management

- User registration using email and password.
- User login using registered credentials.
- Google OAuth authentication through Supabase.
- Authentication session management.
- Retrieve authenticated user information.
- Display the username of the logged-in user.
- User logout functionality.
- Redirect unauthenticated users to the sign-in page.

### 2. Dashboard

- Display the total number of reported items.
- Display separate statistics for LOST and FOUND items.
- Show recently reported items.
- Display item photographs.
- Provide placeholder images when photographs are unavailable.
- Display item names, locations, dates, and reporter usernames.
- Dynamically generate item cards using JavaScript.
- Provide access to item details and claim functionality.

### 3. Item Reporting

Users can report belongings by providing the following information:

- Item name.
- Item category.
- Item description.
- Location where the item was lost or found.
- Item type (LOST or FOUND).
- Optional item photograph.

Additional functionality:

- Validate required form fields.
- Convert appropriate text fields to uppercase before database insertion.
- Generate unique image paths using UUIDs.
- Upload photographs to Supabase Storage.
- Store image paths alongside item information in the database.
- Associate reported items with the authenticated user's ID.
- Store the reporter's username with the item report.

### 4. Browse Items

- Browse reported LOST and FOUND belongings.
- Search for items by name.
- Filter items based on their reporting type.
- View additional item information through Bootstrap modals.
- Display item photographs.
- Display reporter information.
- Display reporting dates and locations.
- Access claim submission functionality.

### 5. Claim Management

FindIt allows users to submit requests when they believe a reported item belongs to them.

Implemented functionality:

- Submit claim requests for reported items.
- Provide descriptions as proof of ownership.
- Retrieve claimant information from the users table.
- Retrieve reporter information from the items table.
- Associate claim requests with the corresponding item.
- Store claim information in the Supabase database.
- Prevent users from claiming their own reported items.
- View claim requests associated with reported items through My Reports.
- Manage claim requests through the reporter-side interface.

### 6. Soft Deletion

FindIt implements soft deletion for reported items.

Instead of permanently removing an item from the database, the application updates its deletion status.

Implemented functionality:

- Delete an item from the user's active listings.
- Associate deletion operations with the authenticated user's ID.
- Update the `is_deleted` column to indicate deletion.
- Prevent users from deleting items belonging to other users through the application logic.
- Exclude deleted items from normal item retrieval.
- Maintain the original database record instead of physically deleting it.
- Update dashboard statistics after deletion.

### 7. Database and Cloud Storage

- Store user profile information.
- Store LOST and FOUND item reports.
- Store item descriptions, categories, locations, and timestamps.
- Store claim requests and associated user information.
- Upload photographs using Supabase Storage.
- Retrieve uploaded photographs using their stored paths.
- Generate unique image filenames using UUIDs.
- Retrieve database records dynamically using the Supabase JavaScript client.

### 8. User Interface and Interaction

- Responsive layouts using Bootstrap 5.3.3.
- Dynamic DOM manipulation.
- Form validation and visual validation indicators.
- Bootstrap modals for item details and confirmation messages.
- Loading indicators during asynchronous operations.
- Error messages and success notifications.
- Interactive navigation and dashboard components.
- Responsive item cards and layouts.

---

## 🖥️ Application Screens and Functionalities

The application is organized into multiple pages, each serving a particular purpose.

| Page | Description |
|---|---|
| `index.html` | Main entry page of the application. |
| `signin.html` | User login using email/password or Google OAuth. |
| `signup.html` | New user registration. |
| `dashboard.html` | Displays item statistics and recently reported belongings. |
| `browseitems.html` | Allows users to browse, search, and filter reported items. |
| `myreports.html` | Displays the user's reported items and associated claim requests. |
| `myclaims.html` | Displays claim requests submitted by the user. |

---

## 🔄 Application Workflow

The general application workflow is:

1. A user opens the FindIt web application.
2. The user registers or signs in.
3. Supabase Authentication verifies the user's credentials.
4. The authenticated user accesses the dashboard.
5. The user can report a LOST or FOUND item.
6. Item information is validated using JavaScript.
7. If a photograph is provided, it is uploaded to Supabase Storage.
8. Item information and the corresponding image path are stored in the database.
9. Other users can browse and search the reported items.
10. A user can submit a claim request by providing proof of ownership.
11. The reporter can review and manage associated claim requests.
12. Users can manage their own reported items, including soft deletion.

---

## 🗑️ Soft Deletion

FindIt uses a soft deletion mechanism to manage reported items.

In a traditional deletion operation, a database record is permanently removed using a DELETE query.

However, FindIt uses an alternative approach.

Each item contains an `is_deleted` Boolean column.

| is_deleted | Meaning |
|---|---|
| `false` | Item is active and available for normal retrieval. |
| `true` | Item has been marked as deleted. |

### How it works

**Step 1: Identify the item**

The application retrieves the authenticated user's ID and the ID of the selected item.

**Step 2: Verify ownership**

The update operation checks both the item ID and the authenticated user's ID.

**Step 3: Update deletion status**

The `is_deleted` column is updated to `true`.

**Step 4: Filter active records**

Normal item retrieval excludes records where `is_deleted` is `true`.

**Step 5: Refresh the interface**

The dashboard and item listings are refreshed to reflect the updated database state.

### Example Supabase update

```javascript
const { data, error } = await supabaseclient
    .from('items')
    .update({ is_deleted: true })
    .eq('id', item_id)
    .eq('user_id', user_id)
    .eq('is_deleted', false);
```

### Example retrieval

```javascript
const { data, error } = await supabaseclient
    .from('items')
    .select('*')
    .eq('is_deleted', false);
```

**Advantages of soft deletion:**

- Original records remain in the database.
- Deleted items can be retained for historical purposes.
- Accidental deletion does not immediately destroy the original record.
- Active listings can exclude deleted records.
- Ownership conditions can be applied to deletion operations.

*Note: Soft deletion does not automatically secure database operations. Appropriate Supabase Row Level Security policies must also be configured.*

---

## 📩 Claim Management Workflow

The claim management process connects users who believe they own an item with the person who reported it.

### Claim submission process

1. A user selects a reported item.
2. The application displays additional item information.
3. The user provides a description as proof of ownership.
4. The application retrieves the authenticated user's information.
5. The application retrieves the original reporter's user ID.
6. The application verifies that the claimant is not the original reporter.
7. A claim request is inserted into the claims table.
8. The reporter can access associated claim requests through My Reports.

### Claim information

Each claim request contains information such as:

- Item ID.
- Claimant user ID.
- Claim description.
- Reporter user ID (`recipient_id`).
- Claimant username.
- Item name.

This information helps associate each claim with the corresponding item and the users involved.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of application pages. |
| CSS3 | Custom styling and visual design. |
| Bootstrap 5.3.3 | Responsive layouts, forms, buttons, cards, and modals. |
| JavaScript | Application logic, event handling, validation, and DOM manipulation. |
| Supabase Auth | User registration, authentication, and session management. |
| Supabase Database | Storing and retrieving application records. |
| Supabase Storage | Cloud-based image uploads and retrieval. |
| Git | Source code version control. |
| GitHub | Repository hosting and project management. |
| UUID | Generating unique image paths. |

---

## 🏗️ Application Architecture

FindIt follows a **frontend-to-Supabase architecture** without a separately developed backend server.

The frontend communicates directly with Supabase through the Supabase JavaScript client.

### Architecture Overview

```text
                  USER
                    |
                    v
             WEB APPLICATION
                    |
          +---------+---------+
          |         |         |
         HTML      CSS    Bootstrap
          |         |         |
          +---------+---------+
                    |
                JavaScript
                    |
                    v
              SUPABASE CLIENT
                    |
                    v
                SUPABASE
                    |
          +---------+---------+
          |         |         |
          v         v         v
        AUTH    DATABASE   STORAGE
          |         |         |
          v         v         v
       Sessions  Records  Item Images
                    |
          +---------+---------+
          |         |         |
          v         v         v
         Users     Items    Claims
```

### Architecture Components

**1. Frontend**

HTML, CSS, Bootstrap, and JavaScript provide the application interface and handle user interactions.

**2. Supabase JavaScript Client**

The JavaScript client communicates with Supabase services and performs authentication, database, and storage operations.

**3. Supabase Authentication**

Handles user registration, login, OAuth authentication, and session management.

**4. Supabase Database**

Stores user profiles, reported items, and claim requests.

**5. Supabase Storage**

Stores uploaded photographs and provides access to images according to the configured storage policies.

**6. Row Level Security**

RLS policies can enforce database-level access restrictions based on authenticated user identity.

---

## 🗄️ Database Design

FindIt uses three primary database tables.

### 1. Users Table

Stores information associated with registered application users.

| Column | Description |
|---|---|
| `user_id` | Unique identifier associated with the authenticated user. |
| `username` | Username displayed in the application. |

### 2. Items Table

Stores information about LOST and FOUND belongings.

| Column | Description |
|---|---|
| `id` | Unique identifier of the item. |
| `user_id` | ID of the user who reported the item. |
| `item_name` | Name of the reported item. |
| `item_type` | LOST or FOUND. |
| `category` | Category of the item. |
| `description` | Additional information about the item. |
| `location` | Location where the item was lost or found. |
| `image_path` | Path of the uploaded image in Supabase Storage. |
| `username` | Username of the reporter. |
| `created_at` | Date and time when the item was reported. |
| `is_deleted` | Boolean indicating whether the item has been soft-deleted. |

### 3. Claims Table

Stores ownership claim requests submitted by users.

| Column | Description |
|---|---|
| `item_id` | ID of the associated reported item. |
| `user_id` | ID of the user submitting the claim. |
| `description` | Description provided as proof of ownership. |
| `recipient_id` | ID of the original item reporter. |
| `username` | Username of the claimant. |
| `item_name` | Name of the associated item. |

*The tables above describe the application's logical data structure. Actual column definitions, constraints, defaults, and relationships should be verified against the Supabase database schema.*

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


---

## 🚀 Getting Started

Follow these steps to run FindIt locally.

### Prerequisites

- A computer with Windows, Linux, or macOS.
- Visual Studio Code or another code editor.
- A modern web browser.
- Git installed on your system.
- A Supabase account.
- A configured Supabase project.

### 1. Clone the Repository

```bash
git clone https://github.com/S-Vikram2008/FindIt-Lost-and-Found-Tracker.git
```

### 2. Navigate to the Project Directory

```bash
cd FindIt-Lost-and-Found-Tracker
```

### 3. Open the Project in Visual Studio Code

```bash
code .
```

### 4. Launch Using Live Server

Install the Live Server extension in Visual Studio Code.

Open `index.html`, right-click, and select **Open with Live Server**.

The application should be accessible at:

```text
http://127.0.0.1:5500/index.html
```

### 5. Configure Supabase

Create and configure your own Supabase project before using authentication, database, and image storage functionalities.

Refer to the configuration instructions below.

---

## ⚙️ Supabase Configuration

FindIt uses Supabase as its Backend-as-a-Service (BaaS) platform.

### Step 1: Create a Supabase Project

Visit [Supabase](https://supabase.com/) and create a new project.

### Step 2: Create Database Tables

Create the following tables:

- `users`
- `items`
- `claims`

Configure their columns according to the database design described above.

### Step 3: Configure Row Level Security

Enable RLS and configure appropriate policies for:

- User profile access.
- Item retrieval and reporting.
- Ownership-based item updates.
- Claim submission and retrieval.
- Claim management.

### Step 4: Configure Supabase Storage

Create a Storage bucket named:

```text
item-images
```

Configure suitable Storage access policies for image uploads and retrieval.

### Step 5: Configure Authentication Providers

Enable the authentication methods required by the application:

- Email and password authentication.
- Google OAuth authentication.

Configure the appropriate Google OAuth credentials and redirect URLs when using Google authentication.

### Step 6: Configure Project Credentials

Obtain the following from your Supabase project:

- Project URL.
- Publishable key.

Update the corresponding configuration in the JavaScript files.

```javascript
const url = 'YOUR_SUPABASE_PROJECT_URL';
const key = 'YOUR_SUPABASE_PUBLISHABLE_KEY';

const supabaseclient =
    window.supabase.createClient(url, key);
```

Use your own project credentials instead of the placeholders.

---

## 🔐 Authentication and Security

Security is an important consideration because FindIt handles user accounts, item information, and claim requests.

The application uses Supabase Authentication to identify logged-in users.

### Security considerations

- Use the Supabase publishable key in frontend applications.
- Never expose the Supabase `service_role` key in frontend code.
- Enable Row Level Security on tables containing user-specific information.
- Restrict item updates according to item ownership.
- Restrict access to user profile information.
- Configure claim access according to claimant and reporter permissions.
- Configure appropriate Storage policies.
- Validate user input before database operations.
- Avoid exposing sensitive personal information.
- Use non-sensitive demonstration data during testing.

**Important:** Client-side ownership checks are not sufficient security on their own. Database-level RLS policies should independently enforce authorization.

---

## 🧪 Testing

FindIt has been tested using multiple user accounts to verify important application workflows.

### Implemented testing scenarios

| Test Scenario | Expected Behaviour |
|---|---|
| User registration | A new account can be registered. |
| Email login | Registered users can authenticate. |
| Google login | Users can authenticate through Google OAuth when configured. |
| Logout | The user session is terminated. |
| Item reporting | A new item is inserted into the database. |
| Image upload | An uploaded photograph is stored in Supabase Storage. |
| Item browsing | Reported items are retrieved and displayed. |
| Item filtering | Listings can be filtered by item type. |
| Claim submission | A claim request is stored in the database. |
| Self-claim prevention | Users cannot claim their own reported items. |
| Soft deletion | An item is marked as deleted instead of being permanently removed. |
| Two-account testing | Item ownership and deletion behaviour are tested using two different accounts. |

Additional end-to-end testing, security-policy verification, and edge-case testing are still planned.

---

## ⚠️ Current Limitations

FindIt is primarily a learning project and is not currently intended for production use.

1. **Email Verification:** Email confirmation is not currently configured.
2. **Authentication Enhancements:** Remember Me and Forgot Password functionalities are pending.
3. **Claim Management:** Some claim-related workflows and status updates require further refinement.
4. **Notifications:** Automated notifications for claim updates are not yet implemented.
5. **Security Configuration:** Database and Storage security depend on correctly configured RLS and access policies.
6. **Testing:** Additional end-to-end and security testing is required.
7. **No Dedicated Backend Server:** The application communicates directly with Supabase instead of using a separately developed backend server.
8. **No Guaranteed Recovery:** FindIt provides a platform for reporting and browsing belongings but cannot guarantee that lost items will be recovered.

---

## 🔮 Future Enhancements

The following improvements are planned for future development:

- Implement Remember Me functionality.
- Add Forgot Password and password recovery.
- Enable email verification.
- Improve claim approval and rejection workflows.
- Introduce clearer claim status tracking.
- Add notifications for claim updates.
- Improve database and Storage security policies.
- Add better loading states and error handling.
- Improve accessibility and mobile responsiveness.
- Implement additional search and filtering options.
- Add comprehensive application testing.
- Improve the overall user experience.

---

## 📚 Learning Outcomes

Developing FindIt provided practical experience in several areas of web development and software engineering.

### Frontend Development

- HTML page structure.
- CSS styling and layouts.
- Responsive web development using Bootstrap.
- JavaScript DOM manipulation.
- Event handling and form validation.
- Bootstrap components and modals.

### JavaScript Programming

- Functions and modular code organization.
- Asynchronous programming using `async` and `await`.
- Promises and asynchronous API operations.
- Working with JavaScript objects and arrays.
- Dynamic content generation.
- Error handling and validation.

### Database Integration

- Integrating a frontend application with Supabase.
- Performing INSERT, SELECT, and UPDATE operations.
- Retrieving records using filtering and sorting.
- Working with authenticated user IDs.
- Understanding ownership-based data operations.
- Implementing soft deletion.
- Understanding database relationships and RLS.

### Authentication and Cloud Services

- Email and password authentication.
- Google OAuth integration.
- Session management.
- Supabase Storage integration.
- Cloud-based image uploads.
- Retrieving stored images using their paths.

### Software Development Practices

- Organizing a multi-page web application.
- Debugging frontend and database integration issues.
- Testing application workflows with multiple accounts.
- Using Git for version control.
- Hosting source code on GitHub.
- Documenting projects using Markdown.

---

## 👨‍💻 Author

**S. Vikram**

B.Tech – Information Technology

GitHub: [@S-Vikram2008](https://github.com/S-Vikram2008)

**Project Repository:** [FindIt – Lost and Found Tracker](https://github.com/S-Vikram2008/FindIt-Lost-and-Found-Tracker)

---

## 📄 License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for more information.

---

## ⭐ Acknowledgement

FindIt was developed as a learning project to explore frontend web development, JavaScript programming, authentication, database integration, cloud storage, and practical application development using Supabase.

The project represents an opportunity to apply programming concepts to a practical problem while gaining experience in building and maintaining a complete web application.

Thank you for visiting the repository!

If you find this project interesting, consider giving the repository a ⭐.

# Sanchit Kandhare — Personal Portfolio

A lightweight, static HTML/CSS/JavaScript portfolio. No build command, database, or backend is required.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Internet is needed for Google Fonts. The website itself works without a backend.

## Update your content
Edit `js/portfolioData.js`. It contains your personal information, About Me, education, skills, projects, certificates, activities and social links.

## Add a certificate
1. Copy the certificate image into `assets/certificates/`.
2. Add an object to the `certificates` array in `js/portfolioData.js`, for example:
   ```js
   {
     "title": "Certificate title",
     "organization": "Issuing organization",
     "date": "Month Year",
     "image": "assets/certificates/my-certificate.jpg",
     "link": ""
   }
   ```
3. Save and refresh the website.

## Add social and project links
In `js/portfolioData.js`, fill in `personal.linkedin`, `personal.github`, and project `github` / `demo` fields. Leave them blank until you have real URLs.

## Replace your profile photo
Replace `assets/images/profile.webp` with your new photo, keeping the same filename.

## Update your resume
Replace the file in `assets/resume/` and update `personal.resume` in `js/portfolioData.js` to the correct relative path.

## Deploy to GitHub and Vercel
1. Create a new GitHub repository.
2. Upload the contents of this folder (including `index.html` at the repository root).
3. In Vercel, choose **Add New → Project**, import the GitHub repository.
4. Framework Preset: **Other**. Build Command: leave empty. Output Directory: leave as `.` or default. Deploy.
5. After deployment, open the live URL and test navigation, theme toggle, resume download and all links.

## Notes
- This project is static, so Python/Flask is not needed for the requested email and social-link contact section.
- Certificate gallery starts empty because no certificate images were included with this request.
- LinkedIn, GitHub, Instagram, project demo and GitHub URLs are intentionally blank placeholders. Add your actual links before publishing.

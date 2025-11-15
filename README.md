# Kingdom Name Generator

A static website that generates fantasy kingdom names with an old kingdom aesthetic. Built for GitHub Pages deployment.

## Features

- 5 themed name generators (Medieval, High Fantasy, Ancient, Elemental, Dark & Mystical)
- Structured epithet generation for complex kingdom titles
- One-click copy to clipboard functionality
- Fully responsive design with old kingdom styling
- Complete legal pages (Privacy Policy, Terms of Service, Contact)
- 100% client-side - no server required

## File Structure

```
/
├── index.html          # Main generator page
├── privacy.html        # Privacy policy
├── terms.html          # Terms of service
├── contact.html        # Contact page
├── CNAME              # Custom domain configuration
├── css/
│   └── style.css      # All styling
└── js/
    ├── main.js        # Application logic
    └── data.js        # Name generation data
```

## Deployment to GitHub Pages

### 1. Create GitHub Repository
- Create a new public repository on GitHub
- Push all files to the `main` branch

### 2. Configure DNS (at your domain registrar)

Add these DNS records for `kingdomnamegenerator.site`:

| Type  | Host | Value                    | TTL  |
|-------|------|--------------------------|------|
| A     | @    | 185.199.108.153         | 3600 |
| A     | @    | 185.199.109.153         | 3600 |
| A     | @    | 185.199.110.153         | 3600 |
| A     | @    | 185.199.111.153         | 3600 |
| CNAME | www  | [username].github.io    | 3600 |

Replace `[username]` with your GitHub username.

### 3. Enable GitHub Pages
1. Go to repository Settings → Pages
2. Under "Custom domain", enter: `kingdomnamegenerator.site`
3. Click Save
4. Wait for DNS verification (may take up to 1 hour)
5. Enable "Enforce HTTPS" (required for copy functionality)

## Local Development

Simply open `index.html` in a web browser. No build process or server required.

## Technologies Used

- HTML5
- CSS3 (with CSS Variables)
- Vanilla JavaScript
- Google Fonts (Cinzel & Lato)

## Browser Compatibility

- Modern browsers with ES6 support
- Clipboard API requires HTTPS (provided by GitHub Pages)

## License

© 2024 kingdomnamegenerator.site

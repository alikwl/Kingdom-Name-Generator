// Kingdom Name Generator - Main Application Logic

// Wait for the DOM to be fully loaded before attaching listeners
document.addEventListener('DOMContentLoaded', () => {
  
  // Get references to all necessary DOM elements from index.html
  const generateBtn = document.getElementById('generate-btn');
  const themeSelect = document.getElementById('theme-select');
  const quantitySelect = document.getElementById('quantity-select');
  const resultsContainer = document.getElementById('results-container');

  // Attach the main event listener to the "Generate" button
  generateBtn.addEventListener('click', () => {
    // Get the user's current selections
    const theme = themeSelect.value;
    const quantity = parseInt(quantitySelect.value, 10);
    
    // 1. Generate the array of names
    const generatedNames = generateNames(theme, quantity);
    
    // 2. Display the names on the page
    displayNames(generatedNames);
  });

  /**
   * The Core Name Generation Logic
   * This function takes the user's theme and quantity, accesses the
   * 'nameData' object (from js/data.js), and builds the names.
   */
  function generateNames(theme, quantity) {
    const names = [];
    
    // Check if the data exists before trying to access it
    if (!nameData[theme] || !nameData[theme].prefixes || !nameData[theme].suffixes) {
      console.error(`No data found for theme: ${theme}`);
      return ["Error: Invalid theme selected."];
    }
    
    const prefixList = nameData[theme].prefixes;
    const suffixList = nameData[theme].suffixes;

    for (let i = 0; i < quantity; i++) {
      // 1. Get random parts
      const prefix = prefixList[Math.floor(Math.random() * prefixList.length)];
      const suffix = suffixList[Math.floor(Math.random() * suffixList.length)];
      
      let finalName = prefix + suffix;

      // 2. Add an epithet (30% chance)
      // This is a key differentiator
      if (Math.random() < 0.3) {
        const epithet = generateEpithet();
        finalName += `, ${epithet}`; // Appends ", the Golden" etc.
      }
      names.push(finalName);
    }
    return names;
  }

  /**
   * The DOM Display Logic
   * This function clears old results and injects the new names
   * as HTML elements into the results container.
   */
  function displayNames(names) {
    // Clear any old results first
    resultsContainer.innerHTML = '';

    // Create and inject the HTML for each name card
    names.forEach(name => {
      const card = document.createElement('div');
      card.className = 'result-card';
      
      const nameEl = document.createElement('p');
      nameEl.className = 'kingdom-name';
      nameEl.textContent = name;
      
      const copyBtn = document.createElement('button');
      copyBtn.className = 'copy-btn';
      copyBtn.textContent = 'Copy';
      
      card.appendChild(nameEl);
      card.appendChild(copyBtn);
      resultsContainer.appendChild(card);
    });

    // Add event listeners to all new "Copy" buttons
    // This must be done *after* they are added to the DOM.
    document.querySelectorAll('.copy-btn').forEach(button => {
      button.addEventListener('click', handleCopyClick);
    });
  }

  /**
   * The Epithet Generation Logic
   * Implements the structured epithet generation.
   * It picks a random template and fills it with random words.
   */
  function generateEpithet() {
    // 1. Helper function to pick a random item from an array
    const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];

    // 2. Pick a random template (e.g., "the [adj] Kingdom")
    let template = randomFrom(epithetData.templates);

    // 3. Replace all placeholders in the template with random words
    //    Using a loop with .replace() ensures all placeholders are filled
    //    (e.g., "[noun]'s [noun_place]")
    let iterations = 0;
    while (template.includes('[') && iterations < 10) {
      template = template.replace('[adj]', randomFrom(epithetData.adj));
      template = template.replace('[noun]', randomFrom(epithetData.noun));
      template = template.replace('[noun_plural]', randomFrom(epithetData.noun_plural));
      template = template.replace('[noun_place]', randomFrom(epithetData.noun_place));
      template = template.replace('[title]', randomFrom(epithetData.title));
      iterations++;
    }

    return template;
  }

  /**
   * The "Copy to Clipboard" Logic
   * Uses the modern navigator.clipboard API, which requires HTTPS
   * (guaranteed by GitHub Pages).
   */
  function handleCopyClick(event) {
    const copyButton = event.target;
    // Find the <p> element that is the sibling of the button
    const nameToCopy = copyButton.previousElementSibling.textContent;

    navigator.clipboard.writeText(nameToCopy)
      .then(() => {
        // Success! Provide visual feedback to the user.
        copyButton.textContent = 'Copied!';
        copyButton.disabled = true;
        
        // Reset the button after 1.5 seconds
        setTimeout(() => {
          copyButton.textContent = 'Copy';
          copyButton.disabled = false;
        }, 1500);
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
        // Fallback for non-HTTPS environments
        copyButton.textContent = 'Failed';
        setTimeout(() => {
          copyButton.textContent = 'Copy';
        }, 1500);
      });
  }
});

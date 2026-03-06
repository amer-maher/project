// script.js - Shared script for all pages
// This file demonstrates: console.log, comments, var/let/const, data types,
// arithmetic, assignment, comparison, logical, and string operators.

// Wait for DOM content loaded before attaching page-specific handlers
document.addEventListener('DOMContentLoaded', function () {
  // Determine which page we're on by checking the body id
  const body = document.body;

  // Home page: Tip & Tax Calculator
  if (body.id === 'home-page') {
    const billInput = document.getElementById('bill');
    const taxInput = document.getElementById('tax');
    const tipInput = document.getElementById('tip');
    const discountInput = document.getElementById('discountCode');
    const calcBtn = document.getElementById('calculateBtn');
    const results = document.getElementById('results');

    // Use var, let and const to show variety
    var discountCode = '';

    // When user clicks Calculate
    calcBtn.addEventListener('click', function () {
      // Get values - using let for mutable variables
      let bill = parseFloat(billInput.value);
      let tax = parseFloat(taxInput.value);
      let tip = parseFloat(tipInput.value);
      discountCode = discountInput.value;

      // Validate inputs using comparisons and logical operators
      if (!bill || bill <= 0) {
        results.textContent = 'Please enter a valid bill amount.';
        return;
      }

      if (isNaN(tax)) { tax = 0; } // assignment operator used
      if (isNaN(tip)) { tip = 0; }

      // Arithmetic operators to compute amounts
      const taxAmount = bill * (tax / 100);
      const tipAmount = bill * (tip / 100);

      // Default discount percent
      let discountPercent = 0;

      // Use comparison and logical operators to check code
      // Example discount codes: SAVE10 gives 10% off, OFF5 gives 5% off
      if (discountCode === 'SAVE10' || discountCode === 'save10') {
        discountPercent = 10; // assignment
      } else if (discountCode === 'OFF5') {
        discountPercent = 5;
      } else {
        // no discount
        discountPercent = 0;
      }

      // Apply discount as percentage of bill
      const discountAmount = bill * (discountPercent / 100);

      // Calculate total using arithmetic and assignment operators
      let total = bill; // start with bill
      total += taxAmount; // add tax
      total += tipAmount; // add tip
      total -= discountAmount; // subtract discount

      // Use typeof and console.log to demonstrate data types
      console.log('bill (type):', typeof bill, 'value:', bill);
      console.log('taxAmount (type):', typeof taxAmount, 'value:', taxAmount);
      console.log('tipAmount (type):', typeof tipAmount, 'value:', tipAmount);
      console.log('discountAmount (type):', typeof discountAmount, 'value:', discountAmount);
      console.log('total (type):', typeof total, 'value:', total);

      // String operators - concatenation and template literals
      const outputStr = 'Bill: $' + bill.toFixed(2) + '\n' +
        `Tax (${tax}%): $${taxAmount.toFixed(2)}\n` +
        ('Tip (' + tip + '%): $' + tipAmount.toFixed(2) + '\n') +
        `Discount (${discountPercent}%): -$${discountAmount.toFixed(2)}\n` +
        `Total: $${total.toFixed(2)}`;

      // Display on page (preserve simple new lines)
      results.textContent = outputStr;
    });
  }

  // Temperature converter page
  if (body.id === 'converter-page') {
    const tempInput = document.getElementById('tempInput');
    const convertBtn = document.getElementById('convertBtn');
    const convResult = document.getElementById('convResult');

    convertBtn.addEventListener('click', function () {
      const raw = tempInput.value.trim();

      // Input validation - check empty and numeric
      if (raw === '') {
        convResult.textContent = 'Please enter a temperature value.';
        return;
      }

      // Use comparison and logical operators
      if (isNaN(raw)) {
        convResult.textContent = 'Please enter a numeric temperature.';
        return;
      }

      // Convert to number
      let value = Number(raw);

      // Show typeof in console
      console.log('input value type:', typeof value);

      // Determine conversion direction
      const directionEls = document.getElementsByName('direction');
      // We'll read radio state without arrays
      let direction = 'c-to-f';
      for (let i = 0; i < directionEls.length; i++) {
        if (directionEls[i].checked) {
          direction = directionEls[i].value;
          break;
        }
      }

      let result;
      let outStr = '';

      if (direction === 'c-to-f') {
        // Celsius to Fahrenheit: (C * 9/5) + 32
        result = (value * 9 / 5) + 32;
        outStr = value + '°C is ' + result.toFixed(2) + '°F';
      } else {
        // Fahrenheit to Celsius: (F - 32) * 5/9
        result = (value - 32) * 5 / 9;
        outStr = value + '°F is ' + result.toFixed(2) + '°C';
      }

      // Log types
      console.log('result type:', typeof result);

      // Display output
      convResult.textContent = outStr;
    });
  }

  // User card generator page
  if (body.id === 'usercard-page') {
    const nameInput = document.getElementById('userName');
    const ageInput = document.getElementById('userAge');
    const langInput = document.getElementById('userLang');
    const genBtn = document.getElementById('generateCardBtn');
    const cardOutput = document.getElementById('cardOutput');

    genBtn.addEventListener('click', function () {
      // Use var/let/const and show comments for each concept
      var name = nameInput.value.trim(); // var used to show older declaration
      let age = parseInt(ageInput.value, 10); // let for mutable numeric
      const lang = langInput.value.trim(); // const for value we don't reassign

      // Basic validation using comparisons
      if (name === '' || isNaN(age) || age <= 0 || lang === '') {
        cardOutput.textContent = 'Please enter valid name, age and favorite language.';
        return;
      }

      // String concatenation
      var greetingConcat = 'Hello, ' + name + '! You are ' + age + ' years old.';

      // Template literal (preferred modern way)
      const greetingTemplate = `Hello, ${name}! You are ${age} years old and like ${lang}.`;

      // Log types and values using console.log
      console.log('name (type):', typeof name, name);
      console.log('age (type):', typeof age, age);
      console.log('lang (type):', typeof lang, lang);

      // Build the card HTML using string operators
      var cardHTML = '';
      cardHTML += '<div style="padding:12px; text-align:center">';
      cardHTML += '<h2>' + name + '</h2>';
      cardHTML += '<p>Age: ' + age + '</p>';
      cardHTML += '<p>Favorite language: ' + lang + '</p>';
      cardHTML += '<p style="font-style:italic;color:#374151">' + greetingTemplate + '</p>';
      cardHTML += '</div>';

      // Show on page
      cardOutput.innerHTML = cardHTML;
    });
  }
});

// End of script.js

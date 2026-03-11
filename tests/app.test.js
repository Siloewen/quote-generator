import test from "node:test";
import assert from "node:assert/strict";

import { getRandomQuote, initializeQuoteApp, quotes } from "../src/app.js";

test("getRandomQuote returns an item from the quote list", () => {
  const quote = getRandomQuote(quotes, () => 0);

  assert.equal(quote, quotes[0]);
});

test("initializeQuoteApp renders a quote on load and updates on click", () => {
  const quoteElement = { textContent: "" };
  const buttonElement = {
    listeners: {},
    addEventListener(eventName, listener) {
      this.listeners[eventName] = listener;
    }
  };

  const fakeDocument = {
    getElementById(id) {
      if (id === "quote") {
        return quoteElement;
      }

      if (id === "new-quote") {
        return buttonElement;
      }

      return null;
    }
  };

  initializeQuoteApp(fakeDocument, () => 0);

  assert.equal(quoteElement.textContent, quotes[0]);
  assert.equal(typeof buttonElement.listeners.click, "function");

  buttonElement.listeners.click();

  assert.equal(quoteElement.textContent, quotes[0]);
});

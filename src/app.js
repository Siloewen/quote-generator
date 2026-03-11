export const quotes = [
  "Small steps every day build remarkable results.",
  "Consistency beats intensity when you keep showing up.",
  "Progress starts the moment you decide to begin.",
  "Confidence grows when action replaces hesitation.",
  "Done is often the first step toward great."
];

export function getRandomQuote(quoteList = quotes, randomFn = Math.random) {
  if (!Array.isArray(quoteList) || quoteList.length === 0) {
    throw new Error("A non-empty quote list is required.");
  }

  const index = Math.floor(randomFn() * quoteList.length);
  return quoteList[index];
}

export function renderQuote(quoteElement, quote) {
  if (!quoteElement) {
    throw new Error("A quote element is required.");
  }

  quoteElement.textContent = quote;
}

export function initializeQuoteApp(doc = document, randomFn = Math.random) {
  const quoteElement = doc.getElementById("quote");
  const buttonElement = doc.getElementById("new-quote");

  if (!quoteElement || !buttonElement) {
    throw new Error("Quote app elements are missing.");
  }

  const updateQuote = () => {
    renderQuote(quoteElement, getRandomQuote(quotes, randomFn));
  };

  buttonElement.addEventListener("click", updateQuote);
  updateQuote();

  return { updateQuote };
}

if (typeof document !== "undefined") {
  initializeQuoteApp();
}

import { api, externalApi, escapeHtml } from "./api.js";
import { renderMarkdown } from "./markdown.js";

/* ── AI Chat Widget (right-docked) ─────────────────────────── */
export function mountChatWidget(container) {
  let open = false;
  let sending = false;
  let inputValue = "";
  const messages = [
    { role: "assistant", text: "Hey! Ask me about anything in the world." },
  ];

  function render() {
    container.innerHTML = `
      <button
        type="button"
        data-chat-toggle
        aria-label="Chat with AI assistant"
        title="Chat with AI assistant"
        class="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-violet-600 text-white shadow-lg shadow-blue-500/35 hover:scale-105 hover:-translate-y-0.5 transition-all flex items-center justify-center cursor-pointer"
      >
        ${
          !open
            ? '<span aria-hidden="true" class="absolute inset-0 rounded-2xl border-2 border-cyan-400/60 animate-pulse-ring pointer-events-none"></span>'
            : ""
        }
        ${
          open
            ? `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>`
            : `<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
              </svg>`
        }
      </button>

      ${
        open
          ? `<div class="chat-panel fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[26rem] rounded-3xl surface-panel flex flex-col overflow-hidden">
              <div class="px-5 py-4 border-b border-hairline flex items-center justify-between gap-3">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/25">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                    </svg>
                  </div>
                  <div>
                    <p class="font-display font-bold text-base text-ink leading-tight">AI Assistant</p>
                    <p class="text-xs text-emeraldAccent flex items-center gap-1.5 code-font">
                      <span class="w-1.5 h-1.5 rounded-full bg-emeraldAccent animate-pulse"></span>
                      <span>online</span>
                    </p>
                    <p class="text-[10px] text-inkMuted mt-0.5">Free tier model — responses may be slow</p>
                  </div>
                </div>
                <button
                  type="button"
                  data-chat-close
                  aria-label="Close AI chat"
                  class="w-8 h-8 rounded-full text-inkMuted hover:text-ink hover:bg-subtle transition-colors flex items-center justify-center cursor-pointer"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div data-chat-messages class="h-80 overflow-y-auto px-4 py-4 space-y-3">
                ${messages
                  .map(
                    (m) => `
                  <div class="flex ${m.role === "user" ? "justify-end" : "justify-start"}">
                    <div class="max-w-[82%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-sm whitespace-pre-wrap shadow-sm"
                        : m.error
                          ? "bg-dangerSoft text-danger rounded-bl-sm"
                          : "bg-subtle text-ink rounded-bl-sm border border-hairline"
                    }">
                      ${m.role === "user" || m.error ? escapeHtml(m.text) : renderMarkdown(m.text)}
                    </div>
                  </div>
                `
                  )
                  .join("")}
                ${
                  sending
                    ? `<div class="flex justify-start">
                        <div class="bg-subtle border border-hairline text-inkMuted px-4 py-2.5 rounded-2xl rounded-bl-sm text-xs code-font animate-pulse">
                          thinking…
                        </div>
                      </div>`
                    : ""
                }
              </div>

              <form data-chat-form class="p-3 border-t border-hairline flex gap-2">
                <input
                  data-chat-input
                  value="${escapeHtml(inputValue)}"
                  placeholder="Type a message…"
                  class="flex-1 px-4 py-2.5 rounded-full editorial-input text-sm"
                />
                <button
                  type="submit"
                  data-chat-send
                  ${sending || !inputValue.trim() ? "disabled" : ""}
                  aria-label="Send message"
                  class="w-10 h-10 rounded-full btn-primary text-sm font-medium disabled:opacity-40 flex items-center justify-center shrink-0 cursor-pointer"
                >
                  ➤
                </button>
              </form>
            </div>`
          : ""
      }
    `;

    const list = container.querySelector("[data-chat-messages]");
    if (list) list.scrollTop = list.scrollHeight;
  }

  container.addEventListener("click", (e) => {
    if (e.target.closest("[data-chat-toggle]")) {
      open = !open;
      render();
      if (open) container.querySelector("[data-chat-input]")?.focus();
    } else if (e.target.closest("[data-chat-close]")) {
      open = false;
      render();
    }
  });

  container.addEventListener("input", (e) => {
    if (e.target.matches("[data-chat-input]")) {
      inputValue = e.target.value;
      const sendBtn = container.querySelector("[data-chat-send]");
      if (sendBtn) sendBtn.disabled = sending || !inputValue.trim();
    }
  });

  container.addEventListener("submit", async (e) => {
    if (!e.target.matches("[data-chat-form]")) return;
    e.preventDefault();
    const text = inputValue.trim();
    if (!text || sending) return;
    inputValue = "";
    messages.push({ role: "user", text });
    sending = true;
    render();
    try {
      const data = await api.post("/genai/chat", { message: text });
      messages.push({ role: "assistant", text: data.response || "…" });
    } catch (err) {
      messages.push({
        role: "assistant",
        text: `Sorry, I couldn't reach the AI service. (${err.message})`,
        error: true,
      });
    } finally {
      sending = false;
      render();
      container.querySelector("[data-chat-input]")?.focus();
    }
  });

  render();
}

/* ── Left-Docked Fun Widgets (Joke + Dog, Nginx-proxied) ──── */
export function mountFloatingWidgets(container) {
  let activeWidget = null; // null | "joke" | "dog"

  // Joke state
  let joke = null;
  let isDarkJoke = false;
  let jokeLoading = false;
  let jokeError = null;
  let punchlineRevealed = false;
  let confirmDark = false;

  // Dog state
  let dogUrl = null;
  let dogLoading = false;
  let dogError = null;

  async function fetchJoke(dark) {
    jokeLoading = true;
    jokeError = null;
    punchlineRevealed = false;
    render();
    try {
      const data = await externalApi.get(dark ? "/dark-joke" : "/joke");
      joke = {
        setup: data.setup || data.joke || "No joke found.",
        punchline: data.punchline || data.delivery || null,
      };
    } catch (err) {
      jokeError = `Couldn't fetch a joke. (${err.message})`;
    } finally {
      jokeLoading = false;
      render();
    }
  }

  async function fetchDog() {
    dogLoading = true;
    dogError = null;
    render();
    try {
      const data = await externalApi.get("/dog");
      dogUrl = data.message;
      render();
    } catch (err) {
      dogError = `The dogs are shy today. (${err.message})`;
      dogLoading = false;
      render();
    }
  }

  function render() {
    const jokeOpen = activeWidget === "joke";
    const dogOpen = activeWidget === "dog";

    container.innerHTML = `
      <!-- Joke trigger -->
      <button
        type="button"
        data-widget-action="toggle-joke"
        aria-label="Get a joke"
        title="Get a joke"
        class="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/35 hover:scale-105 hover:-translate-y-0.5 transition-all flex items-center justify-center text-2xl cursor-pointer"
      >
        ${
          jokeOpen
            ? `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>`
            : '<span aria-hidden="true">😂</span>'
        }
      </button>

      <!-- Dog trigger -->
      <button
        type="button"
        data-widget-action="toggle-dog"
        aria-label="Show a random dog"
        title="Show a random dog"
        class="fixed bottom-6 left-[5.5rem] z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white shadow-lg shadow-emerald-500/30 hover:scale-105 hover:-translate-y-0.5 transition-all flex items-center justify-center text-2xl cursor-pointer"
      >
        ${
          dogOpen
            ? `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>`
            : '<span aria-hidden="true">🐶</span>'
        }
      </button>

      ${
        jokeOpen
          ? `<div class="chat-panel fixed bottom-24 left-6 z-50 w-[calc(100vw-3rem)] sm:w-[24rem] rounded-3xl surface-panel overflow-hidden">
              <div class="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white flex items-center justify-center text-base shadow-md shadow-violet-500/25">
                    ${isDarkJoke ? "🌚" : "😂"}
                  </div>
                  <div>
                    <p class="font-display font-bold text-base text-ink leading-tight">
                      ${isDarkJoke ? "Dark Joke" : "Random Joke"}
                    </p>
                    <p class="text-xs text-violetAccent code-font">
                      ${isDarkJoke ? "jokeapi.dev" : "official-joke-api"}
                    </p>
                  </div>
                </div>
                <div class="flex items-center gap-1">
                  <button
                    type="button"
                    data-widget-action="refresh-joke"
                    aria-label="New joke"
                    title="New joke"
                    class="w-8 h-8 rounded-full text-inkMuted hover:text-ink hover:bg-subtle transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h5M20 20v-5h-5M5 9a8 8 0 0114-3M19 15a8 8 0 01-14 3" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    data-widget-action="close-joke"
                    aria-label="Close"
                    class="w-8 h-8 rounded-full text-inkMuted hover:text-danger hover:bg-subtle transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div class="px-5 py-5 min-h-[8.5rem]">
                ${
                  confirmDark
                    ? `<div>
                        <p class="text-sm font-semibold text-ink mb-2 flex items-center gap-2">
                          <span aria-hidden="true">⚠️</span>
                          <span>Dark joke warning</span>
                        </p>
                        <p class="text-sm text-inkSecondary leading-relaxed mb-5">
                          Some dark jokes can be really offensive. Do you still want one?
                        </p>
                        <div class="flex justify-end gap-2">
                          <button type="button" data-widget-action="cancel-dark" class="px-4 py-2 rounded-full btn-secondary text-xs font-medium cursor-pointer">No</button>
                          <button type="button" data-widget-action="confirm-dark" class="px-4 py-2 rounded-full btn-primary text-xs font-medium cursor-pointer">Yes</button>
                        </div>
                      </div>`
                    : jokeLoading
                      ? `<div class="flex items-center justify-center py-8">
                          <span class="text-xs text-inkMuted code-font animate-pulse uppercase tracking-wider">loading joke…</span>
                        </div>`
                      : jokeError
                        ? `<p class="text-sm text-danger bg-dangerSoft rounded-2xl px-4 py-3">${escapeHtml(jokeError)}</p>`
                        : joke
                          ? `<div>
                              <p class="text-sm text-ink leading-relaxed mb-4">${escapeHtml(joke.setup)}</p>
                              ${
                                joke.punchline
                                  ? punchlineRevealed
                                    ? `<p class="text-sm text-ink leading-relaxed bg-violetSoft rounded-2xl px-4 py-3 font-medium">${escapeHtml(joke.punchline)}</p>`
                                    : `<button type="button" data-widget-action="reveal-punchline" class="px-4 py-2 rounded-full bg-violetSoft text-violetAccent text-xs font-semibold hover:opacity-85 transition-opacity cursor-pointer">view punchline?</button>`
                                  : ""
                              }
                            </div>`
                          : ""
                }
              </div>

              ${
                !confirmDark
                  ? `<div class="px-5 py-3 border-t border-hairline flex justify-end">
                      <button type="button" data-widget-action="ask-dark" class="px-4 py-1.5 rounded-full btn-secondary text-xs font-medium cursor-pointer">
                        🌚 Dark joke ?
                      </button>
                    </div>`
                  : ""
              }
            </div>`
          : ""
      }

      ${
        dogOpen
          ? `<div class="chat-panel fixed bottom-24 left-6 z-50 w-[calc(100vw-3rem)] sm:w-[24rem] rounded-3xl surface-panel overflow-hidden">
              <div class="px-5 py-4 border-b border-hairline flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white flex items-center justify-center text-base shadow-md shadow-emerald-500/25">
                    🐶
                  </div>
                  <div>
                    <p class="font-display font-bold text-base text-ink leading-tight">
                      I <span class="text-danger">♥</span> dogs!
                    </p>
                    <p class="text-xs text-emeraldAccent code-font">dog.ceo</p>
                  </div>
                </div>
                <button
                  type="button"
                  data-widget-action="close-dog"
                  aria-label="Close"
                  class="w-8 h-8 rounded-full text-inkMuted hover:text-danger hover:bg-subtle transition-colors flex items-center justify-center cursor-pointer"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div class="px-5 py-5 min-h-[16rem] flex items-center justify-center">
                ${
                  dogLoading
                    ? '<span class="text-xs text-inkMuted code-font animate-pulse uppercase tracking-wider">fetching a good boy…</span>'
                    : ""
                }
                ${
                  dogError
                    ? `<p class="text-sm text-danger bg-dangerSoft rounded-2xl px-4 py-3">${escapeHtml(dogError)}</p>`
                    : ""
                }
                ${
                  !dogError && dogUrl
                    ? `<img
                        data-dog-img
                        src="${escapeHtml(dogUrl)}"
                        alt="A random dog"
                        class="max-h-80 w-auto rounded-2xl border border-hairline shadow-md ${dogLoading ? "hidden" : "block"}"
                      />`
                    : ""
                }
              </div>

              <div class="px-5 py-3 border-t border-hairline flex justify-end">
                <button
                  type="button"
                  data-widget-action="refresh-dog"
                  class="px-4 py-2 rounded-full bg-emeraldSoft text-emeraldAccent text-xs font-semibold hover:opacity-85 transition-opacity inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>↻</span>
                  <span>Refresh image</span>
                </button>
              </div>
            </div>`
          : ""
      }
    `;

    const dogImg = container.querySelector("[data-dog-img]");
    if (dogImg) {
      if (dogImg.complete && dogImg.naturalWidth > 0) {
        if (dogLoading) {
          dogLoading = false;
          render();
        }
      } else {
        dogImg.addEventListener("load", () => {
          dogLoading = false;
          render();
        });
        dogImg.addEventListener("error", () => {
          dogError = "The dogs are shy today. (Image failed to load)";
          dogLoading = false;
          render();
        });
      }
    }
  }

  container.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-widget-action]");
    if (!btn) return;
    const action = btn.dataset.widgetAction;

    if (action === "toggle-joke") {
      if (activeWidget === "joke") {
        activeWidget = null;
        confirmDark = false;
        joke = null;
        jokeError = null;
        render();
      } else {
        activeWidget = "joke";
        isDarkJoke = false;
        confirmDark = false;
        fetchJoke(false);
      }
    } else if (action === "close-joke") {
      activeWidget = null;
      confirmDark = false;
      joke = null;
      jokeError = null;
      render();
    } else if (action === "refresh-joke") {
      fetchJoke(isDarkJoke);
    } else if (action === "reveal-punchline") {
      punchlineRevealed = true;
      render();
    } else if (action === "ask-dark") {
      confirmDark = true;
      render();
    } else if (action === "cancel-dark") {
      confirmDark = false;
      render();
    } else if (action === "confirm-dark") {
      confirmDark = false;
      isDarkJoke = true;
      fetchJoke(true);
    } else if (action === "toggle-dog") {
      if (activeWidget === "dog") {
        activeWidget = null;
        render();
      } else {
        activeWidget = "dog";
        if (!dogUrl && !dogLoading) {
          fetchDog();
        } else {
          render();
        }
      }
    } else if (action === "close-dog") {
      activeWidget = null;
      render();
    } else if (action === "refresh-dog") {
      fetchDog();
    }
  });

  render();
}

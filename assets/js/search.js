// Full-text search over assets/data/searchcorpus.json, which is downloaded the first time search opens.
// Opening, closing and keyboard focus are handled in beautifuljekyll.js.

(function() {
  const overlay = document.getElementById("beautifuljekyll-search-overlay");
  const input = document.getElementById("nav-search-input");
  const list = document.getElementById("search-results-container");
  const message = document.getElementById("search-message");
  const status = document.getElementById("search-status");
  let corpus = null;
  let loaded = false;
  let statusTimer = null;

  // Lower case without accents, so "disenar" finds "diseñar". Keeps the length of the text the
  // same, because snippets are cut from the original at positions found here.
  const fold = function(text) {
    return Array.from(text.normalize("NFC"), function(c) {
      const plain = c.normalize("NFD")[0].toLowerCase();
      return plain.length === c.length ? plain : c;
    }).join("");
  };

  const words = function(text) {
    return fold(text).split(/[^\p{L}\p{N}+#]+/u).map(function(word) {
      return word.replace(/^[+#]+/, "");
    }).filter(Boolean);
  };

  const isWordChar = function(c) {
    return c !== undefined && /[\p{L}\p{N}]/u.test(c);
  };

  // Position of the first word starting with the term (or equal to it, if whole is true), or -1
  const find = function(text, term, whole) {
    let i = text.indexOf(term);
    while (i >= 0 && (isWordChar(text[i - 1]) || (whole && isWordChar(text[i + term.length])))) {
      i = text.indexOf(term, i + 1);
    }
    return i;
  };

  // One or two letters start too many words, so in the text they only match as a word of their own
  const findInText = function(text, term) {
    return find(text, term, term.length < 3);
  };

  const load = function() {
    if (!corpus) {
      corpus = fetch(overlay.dataset.corpus).then(function(response) {
        if (!response.ok) {
          throw new Error(response.status);
        }
        return response.json();
      }).then(function(posts) {
        loaded = true;
        return posts.map(function(post) {
          post.text = post.text.normalize("NFC");
          post.fields = [[post.title, 8], [post.tags, 5], [post.subtitle, 3], [post.url, 2], [post.text, 1]].map(function(field) {
            return { text: fold(field[0]), weight: field[1] };
          });
          return post;
        });
      });
      corpus.catch(function() { corpus = null; });
    }
    return corpus;
  };

  // Every term has to appear somewhere. Matches in the title count most, then topics,
  // subtitle, address and text.
  const score = function(post, terms) {
    let total = 0;
    for (const term of terms) {
      const best = Math.max.apply(null, post.fields.map(function(field) {
        const at = field.weight === 1 ? findInText(field.text, term) : find(field.text, term);
        if (at < 0) {
          return 0;
        }
        return field.weight * (find(field.text, term, true) >= 0 ? 1.5 : 1);
      }));
      if (best === 0) {
        return 0;
      }
      total += best;
    }
    return total;
  };

  const snippet = function(post, terms) {
    const text = post.fields[4].text;
    const at = terms.map(function(term) { return findInText(text, term); }).find(function(i) { return i >= 0; });
    if (at === undefined) {
      return "";
    }
    const start = at > 50 ? post.text.lastIndexOf(" ", at - 40) + 1 : 0;
    const end = post.text.indexOf(" ", at + 70);
    return (start > 0 ? "… " : "") + post.text.slice(start, end < 0 ? undefined : end) + (end < 0 ? "" : " …");
  };

  const element = function(tag, className, text) {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  };

  const show = function(results, terms) {
    list.replaceChildren.apply(list, results.map(function(post) {
      const link = element("a", "", "");
      link.href = post.url;
      link.lang = post.lang;
      link.append(element("span", "search-title", post.title));
      if (post.subtitle) {
        link.append(element("span", "search-subtitle", post.subtitle));
      }
      // When nothing visible explains the match, show the text that does
      const visible = fold(post.title + " " + post.subtitle);
      if (!terms.every(function(term) { return find(visible, term) >= 0; })) {
        const extract = snippet(post, terms);
        if (extract) {
          link.append(element("span", "search-snippet", extract));
        }
      }
      const item = document.createElement("li");
      item.append(link);
      if (post.date) {
        item.append(element("span", "search-date", post.date));
      }
      return item;
    }));
  };

  // Tell screen readers how many results there are, once the user pauses typing
  const announce = function(text) {
    clearTimeout(statusTimer);
    statusTimer = setTimeout(function() { status.textContent = text; }, 500);
  };

  const search = function() {
    const query = input.value;
    const terms = words(query);
    if (terms.length === 0) {
      list.replaceChildren();
      message.hidden = true;
      announce("");
      return;
    }
    if (!loaded) {
      list.replaceChildren();
      message.hidden = false;
      message.textContent = "Searching…";
    }
    load().then(function(posts) {
      if (input.value !== query) {
        return;
      }
      const results = posts.map(function(post) {
        return { post: post, score: score(post, terms) };
      }).filter(function(result) {
        return result.score > 0;
      }).sort(function(a, b) {
        return b.score - a.score;
      }).map(function(result) {
        return result.post;
      });
      show(results, terms);
      message.hidden = results.length > 0;
      if (results.length === 0) {
        message.replaceChildren(document.getElementById("search-no-results").content.cloneNode(true));
        message.querySelector("span").textContent = query.trim();
      }
      announce(results.length === 0 ? "No results found" : results.length + (results.length === 1 ? " result" : " results"));
    }).catch(function() {
      if (input.value !== query) {
        return;
      }
      list.replaceChildren();
      message.hidden = false;
      message.textContent = "Search couldn't load. Check your connection and try again.";
      announce(message.textContent);
    });
  };

  input.addEventListener("input", search);
  input.addEventListener("focus", function() { load().catch(function() {}); });
})();

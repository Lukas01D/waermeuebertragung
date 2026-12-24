(() => {
  "use strict";

  const namedSymbols = {
    lambda: "λ", vartheta: "ϑ", varepsilon: "ε", phi: "φ", eta: "η", lceil: "⌈", rceil: "⌉",
    sim: "∼", equiv: "≡", ll: "≪", gg: "≫", to: "→", ldots: "…",
    alpha: "α", partial: "∂", nabla: "∇", prime: "′", Delta: "Δ", delta: "δ", theta: "θ", tau: "τ", xi: "ξ",
    sigma: "σ", omega: "ω", infty: "∞", pi: "π", rho: "ρ",
    approx: "≈", Rightarrow: "⇒", rightarrow: "→", longrightarrow: "⟶", cdot: "·",
    times: "×", pm: "±", le: "≤", ge: "≥", leq: "≤", geq: "≥", neq: "≠",
    int: "∫", sum: "∑", prod: "∏", circ: "°",
  };

  function escapeXml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  class TexSubsetParser {
    constructor(source) {
      this.source = String(source || "").trim();
      this.index = 0;
    }

    skipSpaces() {
      while (/\s/.test(this.source[this.index] || "")) this.index += 1;
    }

    readRawGroup() {
      this.skipSpaces();
      if (this.source[this.index] !== "{") {
        const single = this.source[this.index] || "";
        this.index += single ? 1 : 0;
        return single;
      }
      this.index += 1;
      let depth = 1;
      let result = "";
      while (this.index < this.source.length && depth > 0) {
        const char = this.source[this.index++];
        if (char === "{") depth += 1;
        if (char === "}") depth -= 1;
        if (depth > 0) result += char;
      }
      return result;
    }

    parseArgument() {
      this.skipSpaces();
      if (this.source[this.index] === "{") {
        this.index += 1;
        return this.parseSequence("}");
      }
      // Ein ungruppiertes TeX-Argument ist genau ein Token. Andernfalls
      // würde bei T_j^n die Hochstellung versehentlich an j gebunden.
      const char = this.source[this.index] || "";
      if (/[A-Za-z0-9]/.test(char)) {
        this.index += 1;
        return /[0-9]/.test(char) ? `<mn>${char}</mn>` : `<mi>${char}</mi>`;
      }
      return this.parseAtom();
    }

    readDelimiter() {
      this.skipSpaces();
      const char = this.source[this.index] || "";
      if (char !== "\\") {
        this.index += char ? 1 : 0;
        return char === "." ? "" : char;
      }
      this.index += 1;
      const start = this.index;
      while (/[A-Za-z]/.test(this.source[this.index] || "")) this.index += 1;
      if (start === this.index) return this.source[this.index++] || "";
      const name = this.source.slice(start, this.index);
      return namedSymbols[name] || "";
    }

    fence(symbol, form) {
      if (!symbol) return "";
      return `<mo fence="true" form="${form}" stretchy="true" symmetric="true">${escapeXml(symbol)}</mo>`;
    }

    atRightCommand() {
      return this.source.startsWith("\\right", this.index)
        && !/[A-Za-z]/.test(this.source[this.index + 6] || "");
    }

    // \left X … \right Y bilden eine Gruppe. Hoch- und Tiefstellung hinter
    // \right Y setzt parseAtomWithScripts an die ganze Gruppe, damit beide
    // Klammern gemeinsam mit dem Inhalt wachsen.
    parseFencedGroup() {
      const open = this.fence(this.readDelimiter(), "prefix");
      const nodes = [];
      let close = "";
      while (this.index < this.source.length) {
        this.skipSpaces();
        if (this.atRightCommand()) {
          this.index += 6;
          close = this.fence(this.readDelimiter(), "postfix");
          break;
        }
        const before = this.index;
        const node = this.parseAtomWithScripts();
        if (node) nodes.push(node);
        else if (this.index === before) this.index += 1;
      }
      return `<mrow>${open}<mrow>${nodes.join("")}</mrow>${close}</mrow>`;
    }

    parseCommand() {
      this.index += 1;
      const start = this.index;
      while (/[A-Za-z]/.test(this.source[this.index] || "")) this.index += 1;
      if (start === this.index) {
        const punctuation = this.source[this.index++] || "";
        return [",", ";", ":", "!", " "].includes(punctuation)
          ? '<mspace width="0.22em"></mspace>'
          : `<mo>${escapeXml(punctuation)}</mo>`;
      }

      const command = this.source.slice(start, this.index);
      if (command === "left") return this.parseFencedGroup();
      if (command === "right") {
        // Nur ein \right ohne passendes \left kommt hierher.
        this.skipSpaces();
        if(this.source[this.index] === '.') {this.index += 1;return '<mspace width="0em"></mspace>' ;}
        return this.parseAtomWithScripts();
      }
      if (command === "frac") {
        const numerator = this.parseArgument();
        const denominator = this.parseArgument();
        return `<mfrac>${numerator}${denominator}</mfrac>`;
      }
      if (command === "sqrt") return `<msqrt>${this.parseArgument()}</msqrt>`;
      if (["text", "mathrm"].includes(command)) {
        const content = this.readRawGroup().replaceAll("\\ ", " ");
        return `<mtext>${escapeXml(content)}</mtext>`;
      }
      if (command === "mathcal") {
        const content = this.readRawGroup().trim();
        return content === "L" ? "<mi>ℒ</mi>" : `<mi mathvariant="script">${escapeXml(content)}</mi>`;
      }
      if (["bar", "overline"].includes(command)) {
        return `<mover accent="true">${this.parseArgument()}<mo>¯</mo></mover>`;
      }
      if (command === "dot") {
        // Ein Überpunkt ist ein Akzent am Buchstaben, kein hochgestelltes Zeichen.
        const base=this.parseArgument();
        const adjusted=/^[Qq]$/.test(base.replace(/<[^>]*>/g, ""));
        const accent=adjusted?'<mpadded depth="0.07em"><mspace class="math-dot-mark" width="0.18em" height="0.18em" depth="0em" mathbackground="currentColor"></mspace></mpadded>':'<mo accent="true" stretchy="false">˙</mo>';
        return `<mover accent="true"${adjusted?' class="math-dot"':''}>${base}${accent}</mover>`;
      }
      if (["exp", "min", "max", "sin", "cos", "tan", "ln"].includes(command)) {
        return `<mi mathvariant="normal">${command}</mi>`;
      }
      if (["quad", "qquad"].includes(command)) {
        return `<mspace width="${command === "qquad" ? "2em" : "1em"}"></mspace>`;
      }
      if (namedSymbols[command]) {
        const symbol = namedSymbols[command];
        return /[αΔδθτξσωπρλϑηε]/.test(symbol) ? `<mi>${symbol}</mi>` : `<mo>${symbol}</mo>`;
      }
      return `<mi>${escapeXml(command)}</mi>`;
    }

    identifierMarkup(word) {
      const normalWords = new Set(["in", "out", "sp", "end", "opt", "cl", "bias"]);
      if (word.length > 3 || normalWords.has(word.toLowerCase())) {
        return `<mtext>${escapeXml(word)}</mtext>`;
      }
      return [...word].map((char) => `<mi>${escapeXml(char)}</mi>`).join("");
    }

    parseAtom() {
      this.skipSpaces();
      const char = this.source[this.index];
      if (!char) return "";
      if (char === "{") {
        this.index += 1;
        return this.parseSequence("}");
      }
      if (char === "\\") return this.parseCommand();
      if (/[0-9]/.test(char)) {
        const token = this.source.slice(this.index).match(/^\d+(?:(?:\{,\}|\.)\d+)?/)[0];
        this.index += token.length;
        return `<mn>${escapeXml(token.replace('{,}', ','))}</mn>`;
      }
      if (/[A-Za-zÄÖÜäöüß]/.test(char)) {
        const start = this.index;
        while (/[A-Za-zÄÖÜäöüß]/.test(this.source[this.index] || "")) this.index += 1;
        return this.identifierMarkup(this.source.slice(start, this.index));
      }
      this.index += 1;
      if (char === "'") return "<mo>′</mo>";
      if (char === "-" || char === "−") return "<mo>−</mo>";
      if (char === "/") return '<mo lspace="0" rspace="0" stretchy="false">/</mo>';
      return `<mo>${escapeXml(char)}</mo>`;
    }

    parseAtomWithScripts() {
      this.skipSpaces();
      let base;
      if (["_", "^"].includes(this.source[this.index])) base = "<mrow></mrow>";
      else base = this.parseAtom();
      if (!base) return "";

      let subscript = null;
      let superscript = null;
      if (this.source[this.index] === "'") {
        this.index += 1;
        superscript = "<mo>′</mo>";
      }
      while (true) {
        this.skipSpaces();
        const marker = this.source[this.index];
        if (marker !== "_" && marker !== "^") break;
        this.index += 1;
        // A leading numeric sign in a script is unary, with no operator gaps.
        const value = this.parseArgument().replace(/^((?:<mrow>)*)<mo>−<\/mo>(?=(?:<\/mrow>)*(?:<mrow>)*<mn>)/,'$1<mo form="prefix" lspace="0" rspace="0">−</mo>');
        if (marker === "_") subscript = value;
        else superscript = value;
      }
      base = `<mrow>${base}</mrow>`;
      if (subscript && superscript) return `<msubsup>${base}${subscript}${superscript}</msubsup>`;
      if (subscript) return `<msub>${base}${subscript}</msub>`;
      if (superscript) return `<msup>${base}${superscript}</msup>`;
      return base;
    }

    parseSequence(stopCharacter = null) {
      const nodes = [];
      while (this.index < this.source.length) {
        this.skipSpaces();
        if (stopCharacter && this.source[this.index] === stopCharacter) {
          this.index += 1;
          break;
        }
        const node = this.parseAtomWithScripts();
        if (node) nodes.push(node);
        else this.index += 1;
      }
      return `<mrow>${nodes.join("")}</mrow>`;
    }

    render(display = false) {
      let body = this.parseSequence();
      if (!display) {
        // Simple inline parentheses keep the text size, including unit powers.
        // Fractions, roots and accents retain native stretchy delimiters.
        const openings=[], fixed=new Set();
        for (const match of body.matchAll(/<mo>([()])<\/mo>/g)) {
          if (match[1] === '(') openings.push(match.index);
          else {
            const start=openings.pop();
            if (start !== undefined && !/<(?:mfrac|msqrt|mroot|mover|munder|munderover|mtable)\b/.test(body.slice(start,match.index))) {
              fixed.add(start);fixed.add(match.index);
            }
          }
        }
        body=body.replace(/<mo>([()])<\/mo>/g,(node,char,index)=>fixed.has(index)?`<mo stretchy="false">${char}</mo>`:node);
      }
      return `<math xmlns="http://www.w3.org/1998/Math/MathML" display="${display ? "block" : "inline"}"><semantics>${body}<annotation encoding="application/x-tex">${escapeXml(this.source)}</annotation></semantics></math>`;
    }
  }

  window.PDC_MATH = {
    render(source, display = false) {
      try { return new TexSubsetParser(source).render(display); }
      catch { return `<span class="math-fallback">${escapeXml(source)}</span>`; }
    },
  };

  // R7-23: the existing MathML names a formula's horizontal scroll group.
  // Keep native mathematical structure; never substitute a raw TeX label.
  const area = document.getElementById("workspace-scroll");
  if (!area) return;
  let scheduled = false, nextId = 0;
  const observed = new Set(), keyboardMounted = new WeakSet();
  const resize = typeof ResizeObserver === "function"
    ? new ResizeObserver(schedule) : null;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateFormulaFocus);
  }
  function updateFormulaFocus() {
    scheduled = false;
    for (const node of observed) {
      if (!node.isConnected) { resize?.unobserve(node); observed.delete(node); }
    }
    area.querySelectorAll(".formula").forEach((wrap) => {
      const math = wrap.querySelector("math");
      const body = math?.querySelector("semantics")?.firstElementChild;
      const overflowing = wrap.clientWidth > 0 && wrap.scrollWidth > wrap.clientWidth + 2;
      wrap.tabIndex = overflowing ? 0 : -1;
      wrap.removeAttribute("aria-label");
      if (overflowing && body) {
        if (!body.id) body.id = "r7-math-" + (++nextId);
        wrap.setAttribute("role", "group");
        wrap.setAttribute("aria-labelledby", body.id);
      } else {
        wrap.removeAttribute("role");
        wrap.removeAttribute("aria-labelledby");
      }
      for (const node of [wrap, math].filter(Boolean)) {
        if (resize && !observed.has(node)) { observed.add(node); resize.observe(node); }
      }
      if (!keyboardMounted.has(wrap)) {
        keyboardMounted.add(wrap);
        wrap.addEventListener("keydown", (event) => {
          if (event.target !== wrap || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          if (event.key === "Home") wrap.scrollLeft = 0;
          else if (event.key === "End") wrap.scrollLeft = wrap.scrollWidth;
          else wrap.scrollLeft += (event.key === "ArrowRight" ? 1 : -1) * Math.max(80, wrap.clientWidth * .6);
        });
      }
    });
  }
  new MutationObserver(schedule).observe(area, { childList: true, subtree: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("wue:content-changed", schedule);
  window.addEventListener("wue-language-change", schedule);
  document.fonts?.ready.then(schedule);
  schedule();
})();

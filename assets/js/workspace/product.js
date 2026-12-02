/* Page behaviour: WORKSPACE/product.html */

(function () {
      const form = document.getElementById('assistant-form');
      const input = document.getElementById('assistant-input');
      const preview = document.getElementById('assistant-preview-text');
      const chips = document.querySelectorAll('.assistant-chip');

      const responses = {
        "Which products are running low?": "8 products are below minimum stock, led by Mechanical Keyboard (2 left), USB Hub (3 left), and Wireless Mouse (4 left).",
        "Show today's sales summary.": "Today's sales total ₹42,800 across 6 orders, tracking 12.5% above last Tuesday's run rate.",
        "Which orders are still pending?": "24 orders are awaiting processing, including ORD-4821 (Apex Electronics) and PO-1093 (Metro Peripherals)."
      };

      function handlePrompt(text) {
        const trimmed = text.trim();
        if (!trimmed) return;
        preview.textContent = responses[trimmed] || ("Checking StockFlow records for: \"" + trimmed + "\" — 1,248 active SKUs and 24 pending orders analyzed.");
        input.value = '';
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        handlePrompt(input.value);
      });

      chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          handlePrompt(chip.getAttribute('data-prompt') || chip.textContent);
        });
      });
    })();

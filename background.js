chrome.action.onClicked.addListener((tab) => {
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      const fileElement = document.querySelector('div.t-24.job-details-jobs-unified-top-card__job-title > h1');
      const filename = fileElement?.innerText.trim();

      const el = document.querySelector('div.jobs-description__content.jobs-description-content.jobs-description__content--condensed');

      const currentUrl = window.location.href;
      
      const style = `

      body {
        font-family: "Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      }

      .job-tag {
        display: inline-block;
        padding: 6px 12px;
        margin: 4px;
        border: 1px solid #d0d7de;
        border-radius: 20px;
        background: #f8f9fa;
        font-size: 14px;
        color: #333;
        list-style: none;
      }
      .job-tag-list {
        padding: 0;
        margin: 0;
      }

      `;

      const link = document.createElement("a");
      link.href = currentUrl;
      link.innerText = filename;
      

      if (!el) {
        alert("Element not found");
        return;
      }

      const container = document.querySelector('body');
      //const container = document.querySelector('.job-details-fit-level-preferences');
      const spans = container.querySelectorAll('span.tvm__text.tvm__text--low-emphasis');

      const ul = document.createElement('ul');
      ul.classList.add("job-tag-list");

      spans.forEach(span => {
        const li = document.createElement('li');
        li.textContent = `✓ ${span.innerText.trim()}`;
        li.classList.add("job-tag");
        ul.appendChild(li);
      });

      const htmlContent = el.innerHTML;
      const html = `<html><head><meta charset="UTF-8"><title>${filename}</title><style>${style}</style></head><body><h1>${link.outerHTML}</h1>${ul.outerHTML}${htmlContent}</body></html>`;
      const blob = new Blob([html], { type: "text/html" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  });
});
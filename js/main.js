/**
 * ScanSavvy project page — lightweight interactions
 */

(function () {
  // Auto-show local demo video if the file exists
  const video = document.getElementById('demo-video');
  const placeholder = document.getElementById('video-placeholder');

  if (video && placeholder) {
    video.addEventListener('loadeddata', function () {
      placeholder.classList.add('hidden');
      video.classList.remove('hidden');
    });

    video.addEventListener('error', function () {
      // Keep placeholder visible when demo.mp4 is not yet added
    });

    // Trigger load attempt
    video.load();
  }

  // Copy BibTeX
  const copyBtn = document.getElementById('copy-bibtex');
  const bibtexCode = document.getElementById('bibtex-code');

  if (copyBtn && bibtexCode) {
    copyBtn.addEventListener('click', async function () {
      const text = bibtexCode.textContent.trim();

      try {
        await navigator.clipboard.writeText(text);
        copyBtn.classList.add('copied');
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';

        setTimeout(function () {
          copyBtn.classList.remove('copied');
          copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
        }, 2000);
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(function () {
          copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy';
        }, 2000);
      }
    });
  }
})();

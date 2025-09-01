// app.js: client helpers (search, sidebar active link)
(function(){
  window.initTableSearch = function(inputId, tableSelector) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener('input', function(){
      const q = this.value.trim().toLowerCase();
      document.querySelectorAll(tableSelector+' tbody tr').forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.indexOf(q) !== -1 ? '' : 'none';
      });
    });
  };

  // mark active sidebar link
  document.addEventListener('DOMContentLoaded', function(){
    try{
      const path = location.pathname;
      document.querySelectorAll('.sidebar-link').forEach(a=>{
        if (a.dataset.path === path) a.classList.add('active');
      });
    }catch(e){}
  });
})();

// file drop + preview support
(function(){
  function createPreview(file){
    const item = document.createElement('div');
    item.className = 'preview-item';
    const btn = document.createElement('button');
    btn.className = 'remove-preview';
    btn.type = 'button';
    btn.textContent = '×';
    btn.addEventListener('click', ()=> item.remove());
    if (file.type.startsWith('image/')){
      const img = document.createElement('img');
      img.src = URL.createObjectURL(file);
      item.appendChild(img);
    } else if (file.type.startsWith('video/')){
      const v = document.createElement('video'); v.src = URL.createObjectURL(file); v.controls = true; item.appendChild(v);
    } else {
      const span = document.createElement('div'); span.textContent = file.name; item.appendChild(span);
    }
    item.appendChild(btn);
    return item;
  }

  function wireFileDrop(dropSelector, inputSelector, previewContainer){
    const drop = document.querySelector(dropSelector);
    const input = document.querySelector(inputSelector);
    const preview = document.querySelector(previewContainer);
    if (!drop || !input || !preview) return;
    ['dragenter','dragover'].forEach(ev=> drop.addEventListener(ev, e=>{ e.preventDefault(); drop.classList.add('dragover'); }));
    ['dragleave','drop'].forEach(ev=> drop.addEventListener(ev, e=>{ e.preventDefault(); drop.classList.remove('dragover'); }));
    drop.addEventListener('drop', e=>{
      const files = Array.from(e.dataTransfer.files || []);
      for (const f of files){
        const node = createPreview(f);
        preview.appendChild(node);
      }
      // append to input.files via DataTransfer
      const dt = new DataTransfer();
      for (const f of Array.from(input.files || []).concat(files)) dt.items.add(f);
      input.files = dt.files;
    });
    // click proxy
    drop.addEventListener('click', ()=> input.click());
    input.addEventListener('change', ()=>{
      preview.innerHTML = '';
      for (const f of input.files) preview.appendChild(createPreview(f));
    });
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    wireFileDrop('.file-drop-images','#imagesInput','.preview-images');
    wireFileDrop('.file-drop-video','#videoInput','.preview-video');
  });
})();

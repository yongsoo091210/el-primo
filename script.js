articlesContainer.innerHTML = '<p>검색 결과가 없습니다.</p>';
return;
}
list.forEach(item =>{
const card = document.createElement('article');
card.className = 'card';
card.innerHTML = `
<h4>${item.title}</h4>
<p>${item.summary}</p>
<div style="margin-top:8px;display:flex;gap:8px;align-items:center">
<small style="color:#6b7280">출처: ${item.source}</small>
<button data-id="${item.id}" class="detailBtn" style="margin-left:auto;padding:6px 8px;border-radius:6px;border:1px solid #e5e7eb;background:#fff;cursor:pointer">자세히</button>
</div>
`;
articlesContainer.appendChild(card);
})
}


function openModal(id){
const article = sampleArticles.find(a=>a.id===Number(id));
if(!article) return;
modalTitle.textContent = article.title;
modalSummary.textContent = article.summary;
modalLink.href = article.source;
modal.classList.remove('hidden');
modal.setAttribute('aria-hidden','false');
}


function closeModalFn(){
modal.classList.add('hidden');
modal.setAttribute('aria-hidden','true');
}


// 검색 (제목, 요약, 태그 검색)
function doSearch(){
const q = searchInput.value.trim().toLowerCase();
if(!q){ renderArticles(sampleArticles); return; }
const res = sampleArticles.filter(a=>
a.title.toLowerCase().includes(q) ||
a.summary.toLowerCase().includes(q) ||
a.tags.join(' ').toLowerCase().includes(q)
);
renderArticles(res);
}


// 이벤트
searchBtn.addEventListener('click', doSearch);
searchInput.addEventListener('keydown',e=>{ if(e.key === 'Enter') doSearch(); });


articlesContainer.addEventListener('click',e=>{
const btn = e.target.closest('.detailBtn');
if(btn){ openModal(btn.dataset.id); }
});
closeModal.addEventListener('click', closeModalFn);
modal.addEventListener('click',e=>{ if(e.target === modal) closeModalFn(); });


// 폼 간단 검증 및 더미 전송
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit',e=>{
e.preventDefault();
const form = new FormData(contactForm);
// 실제 사이트에서는 백엔드(예: /api/contact)로 전송
alert('문의가 접수되었습니다. 빠른 시일 내에 답변드리겠습니다.');
contactForm.reset();
});


// 초기 렌더
renderArticles(sampleArticles);
// 연도 자동 업데이트
document.getElementById('year').textContent = new Date().getFullYear();
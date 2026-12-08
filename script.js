
const sector=document.querySelector('#sector');
document.querySelectorAll('[data-sector]').forEach(link=>link.addEventListener('click',()=>{sector.value=link.dataset.sector}));
document.querySelector('#draft').addEventListener('submit',event=>{
 event.preventDefault();
 const fields=new FormData(event.currentTarget);
 const contents=['To Nithin Foreign Employment','Candidate enquiry','', 'Name: '+fields.get('candidate'),'Sector: '+fields.get('sector'),'',fields.get('message')].join('\n');
 window.location.href='mailto:nithinforeignemployement@gmail.com?subject='+encodeURIComponent('Candidate enquiry')+'&body='+encodeURIComponent(contents);
 document.querySelector('#status').textContent='If your email app did not open, use the email address shown above.';
});

document.querySelector("#draft fieldset").disabled=false;

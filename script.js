(function(){
  var DEMO_EMAIL='demo@dawaeegypt.com';
  var DEMO_PASS='Demo@1234';

  function goAuth(name){
    document.getElementById('appSection').classList.add('hidden');
    document.getElementById('authSection').classList.remove('hidden');
    ['login','register','forgot','otp','newpass'].forEach(function(s){
      document.getElementById('screen-'+s).classList.add('hidden');
    });
    document.getElementById('screen-'+name).classList.remove('hidden');
    history.replaceState(null,'','?auth='+name);
  }
  function goApp(page){
    document.getElementById('authSection').classList.add('hidden');
    document.getElementById('appSection').classList.remove('hidden');
    document.getElementById('pg-landing').classList.add('hidden');
    document.getElementById('appHeader').classList.remove('hidden');
    document.getElementById('appBody').style.display='flex';
    document.getElementById('appSidebar').classList.remove('hidden');
    document.getElementById('fabAI').classList.remove('hidden');
    goPage(page);
  }

  function fillDemoLogin(){
    var email=document.getElementById('loginEmail');
    var pass=document.getElementById('loginPass');
    if(email) email.value=DEMO_EMAIL;
    if(pass) pass.value=DEMO_PASS;
  }

  function loginSubmit(){
    var email=document.getElementById('loginEmail');
    var pass=document.getElementById('loginPass');
    var emailVal=email?email.value.trim():'';
    var passVal=pass?pass.value:'';
    if(emailVal===DEMO_EMAIL&&passVal===DEMO_PASS){
      goApp('home');
      return;
    }
    alert('بيانات الدخول غير صحيحة. استخدم البيانات التجريبية الظاهرة أعلى النموذج.');
  }
  function goPage(name){
    document.querySelectorAll('.page').forEach(function(p){ p.classList.add('hidden'); });
    var pg=document.getElementById('pg-'+name);
    if(pg) pg.classList.remove('hidden');
    document.querySelectorAll('.ah-lnk,.sb-lnk').forEach(function(a){
      a.classList.toggle('active', a.dataset.pg===name);
    });
    var noSidebar=['chat','medicine','medicine-info','article-detail','video-detail'];
    if(noSidebar.indexOf(name)!==-1){
      document.getElementById('appSidebar').classList.add('hidden');
    } else {
      document.getElementById('appSidebar').classList.remove('hidden');
    }
    history.replaceState(null,'','?page='+name);
    window.scrollTo(0,0);
  }
  function togglePass(id,btn){
    var inp=document.getElementById(id);
    if(inp.type==='password'){
      inp.type='text';
      btn.innerHTML='<i class="fa-regular fa-eye"></i>';
    } else {
      inp.type='password';
      btn.innerHTML='<i class="fa-regular fa-eye-slash"></i>';
    }
  }
  function otpNext(inp,idx){
    if(inp.value.length===1&&idx<4){
      var boxes=document.querySelectorAll('.otp-box');
      if(boxes[idx]) boxes[idx].focus();
    }
  }
  function sendChat(){
    var inp=document.getElementById('chatInput');
    var txt=inp.value.trim();
    if(!txt) return;
    addMsg('chatMsgs',txt,true);
    inp.value='';
    setTimeout(function(){
      addMsg('chatMsgs','\u0634\u0643\u0631\u064b\u0627 \u0639\u0644\u0649 \u0633\u0624\u0627\u0644\u0643! \u0647\u0630\u0627 \u0633\u0624\u0627\u0644 \u0645\u0647\u0645 \u062c\u062f\u064b\u0627. \u0623\u0646\u0635\u062d\u0643 \u0628\u0645\u0631\u0627\u062c\u0639\u0629 \u0627\u0644\u0637\u0628\u064a\u0628 \u0627\u0644\u0645\u062e\u062a\u0635 \u0644\u0644\u062d\u0635\u0648\u0644 \u0639\u0644\u0649 \u0625\u062c\u0627\u0628\u0629 \u062f\u0642\u064a\u0642\u0629 \u062a\u0646\u0627\u0633\u0628 \u062d\u0627\u0644\u062a\u0643. \u0647\u0644 \u062a\u0631\u064a\u062f \u0645\u0639\u0644\u0648\u0645\u0627\u062a \u0625\u0636\u0627\u0641\u064a\u0629\u061f',false);
    },900);
  }
  function addMsg(containerId,txt,isUser){
    var c=document.getElementById(containerId);
    var d=document.createElement('div');
    d.className=isUser?'chat-user-msg':'chat-ai-msg';
    if(isUser){
      d.innerHTML='<div class="chat-bubble chat-bubble-user">'+txt+'<span class="chat-time">'+getTime()+'</span></div>';
    } else {
      d.innerHTML='<img src="assets/logo.png" class="chat-av" alt=""/><div class="chat-bubble chat-bubble-ai"><p>'+txt+'</p><span class="chat-time">'+getTime()+'</span></div>';
    }
    c.appendChild(d);
    c.scrollTop=c.scrollHeight;
  }
  function getTime(){
    var d=new Date(),h=d.getHours(),m=d.getMinutes();
    var ampm=h>=12?'PM':'AM';
    h=h%12||12;
    return h+':'+(m<10?'0':'')+m+' '+ampm;
  }
  function askQ(txt){
    goPage('chat');
    var inp=document.getElementById('chatInput');
    inp.value=txt;
    inp.focus();
  }
  function sendModalChat(){
    var inp=document.getElementById('cmInput');
    var txt=inp.value.trim();
    if(!txt) return;
    var c=document.getElementById('cmMsgs');
    var d=document.createElement('div');
    d.style.cssText='display:flex;justify-content:flex-start;margin-bottom:8px';
    d.innerHTML='<div style="background:var(--blue);color:#fff;padding:9px 13px;border-radius:10px 0 10px 10px;font-size:13px;max-width:80%">'+txt+'<span style="font-size:11px;color:rgba(255,255,255,.6);display:block;margin-top:3px">'+getTime()+'</span></div>';
    c.appendChild(d);
    inp.value='';
    setTimeout(function(){
      var r=document.createElement('div');
      r.className='cm-ai';
      r.innerHTML='<img src="assets/logo.png" class="cm-av" alt=""/><div class="cm-bubble">\u0634\u0643\u0631\u064b\u0627 \u0639\u0644\u0649 \u0633\u0624\u0627\u0644\u0643! \u0623\u0646\u0627 \u0647\u0646\u0627 \u0644\u0644\u0645\u0633\u0627\u0639\u062f\u0629. \u0647\u0644 \u062a\u0631\u064a\u062f \u0645\u0632\u064a\u062f\u064b\u0627 \u0645\u0646 \u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644\u061f<span class="cm-time">'+getTime()+'</span></div>';
      c.appendChild(r);
      c.scrollTop=c.scrollHeight;
    },800);
    c.scrollTop=c.scrollHeight;
  }
  function closeChatModal(){
    document.getElementById('chatModal').classList.add('hidden');
  }
  function setTab(btn){
    btn.closest('.filter-tabs').querySelectorAll('.ftab').forEach(function(t){
      t.classList.remove('active');
    });
    btn.classList.add('active');
  }
  function init(){
    var p=new URLSearchParams(location.search);
    if(p.get('page')){ goApp(p.get('page')); }
    else if(p.get('auth')){ goAuth(p.get('auth')); }
    else { goAuth('login'); }
  }
  window.goAuth=goAuth;
  window.goApp=goApp;
  window.goPage=goPage;
  window.fillDemoLogin=fillDemoLogin;
  window.loginSubmit=loginSubmit;
  window.togglePass=togglePass;
  window.otpNext=otpNext;
  window.sendChat=sendChat;
  window.askQ=askQ;
  window.sendModalChat=sendModalChat;
  window.closeChatModal=closeChatModal;
  window.setTab=setTab;
  document.addEventListener('DOMContentLoaded',init);
})();
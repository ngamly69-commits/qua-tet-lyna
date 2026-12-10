// Nhạc nền Tết: phát video YouTube ẩn, tự phát khi mở web.
// Trình duyệt chặn tự phát có tiếng trước khi khách chạm vào trang,
// nên nếu bị chặn thì nhạc bật ngay lần chạm/bấm đầu tiên.
(function(){
  var VID='kyq22bjXNNk';  // mã video YouTube, dung-web.py tự điền từ thong-tin.json
  if(!VID)return;
  var muon=localStorage.getItem('nhac')!=='tat';   // khách đã tắt thì lần sau không tự bật
  var p=null,san=false;

  var css=document.createElement('style');
  css.textContent='#nhacyt{position:fixed;left:-9999px;top:0;width:200px;height:113px}'+
    '#nhacbtn{position:fixed;left:14px;bottom:14px;z-index:9999;width:46px;height:46px;border-radius:50%;border:0;cursor:pointer;'+
    'background:#c8102e;color:#fff;font-size:22px;box-shadow:0 4px 14px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center}'+
    '#nhacbtn.tat{background:#777}#nhacbtn.phat{animation:nhacq 2.4s linear infinite}'+
    '@keyframes nhacq{to{transform:rotate(360deg)}}@media print{#nhacbtn{display:none}}';
  document.head.appendChild(css);

  var hop=document.createElement('div');hop.id='nhacyt';
  var b=document.createElement('button');b.id='nhacbtn';b.type='button';b.textContent='🎵';
  b.title='Bật/tắt nhạc';b.setAttribute('aria-label','Bật hoặc tắt nhạc nền');
  document.body.appendChild(hop);document.body.appendChild(b);

  function ve(){var dang=san&&p.getPlayerState&&p.getPlayerState()===1&&!p.isMuted();
    b.className=dang?'phat':(muon?'':'tat');b.textContent=dang?'🎵':'🔇';}
  function bat(){if(!san)return;p.unMute();p.setVolume(60);p.playVideo();}
  function tat(){if(!san)return;p.pauseVideo();}

  b.addEventListener('click',function(e){e.stopPropagation();
    var dang=san&&p.getPlayerState()===1&&!p.isMuted();
    if(dang){muon=false;localStorage.setItem('nhac','tat');tat();}
    else{muon=true;localStorage.removeItem('nhac');bat();}
    setTimeout(ve,300);});

  // Lần chạm đầu tiên vào trang: bật nhạc nếu chưa kêu
  function cham(){if(!muon||!san)return;bat();setTimeout(ve,400);
    ['pointerdown','keydown','touchstart'].forEach(function(t){document.removeEventListener(t,cham,true)});}
  ['pointerdown','keydown','touchstart'].forEach(function(t){document.addEventListener(t,cham,true)});

  window.onYouTubeIframeAPIReady=function(){
    p=new YT.Player('nhacyt',{videoId:VID,width:200,height:113,
      playerVars:{autoplay:muon?1:0,loop:1,playlist:VID,controls:0,playsinline:1,rel:0},
      events:{
        onReady:function(){san=true;if(muon)bat();else p.mute();ve();},
        onStateChange:ve
      }});
  };
  var s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s);
})();

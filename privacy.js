'use strict';
(() => {
  const IDLE_MS = 5 * 60 * 1000;
  const labels = {
    en: ['Privacy checkpoint','Clear my data now','Private inputs and results cleared.','No account or salary uploads. This site clears entries on navigation or after 5 minutes without activity. Downloads and device/browser records are outside our control.','Privacy & security details'],
    ta: ['தனியுரிமைப் பாதுகாப்பு','என் விவரங்களை இப்போதே அழி','உள்ளிட்ட விவரங்களும் முடிவுகளும் அழிக்கப்பட்டன.','கணக்கு தேவையில்லை; சம்பளத் தகவல்கள் server-க்கு அனுப்பப்படுவதில்லை. வெளியேறும்போதும் 5 நிமிடம் செயல்பாடின்றி இருந்தாலும் உள்ளீடுகள் அழிக்கப்படும். பதிவிறக்கங்கள், சாதனம் மற்றும் உலாவிப் பதிவுகளை இந்தத் தளம் நீக்க முடியாது.','தனியுரிமை மற்றும் பாதுகாப்பு'],
    hi: ['गोपनीयता सुरक्षा','मेरा डेटा अभी मिटाएँ','निजी जानकारी और परिणाम साफ किए गए।','खाता या वेतन अपलोड नहीं। पेज छोड़ने पर या 5 मिनट निष्क्रिय रहने पर जानकारी साफ होती है। डाउनलोड व डिवाइस/ब्राउज़र रिकॉर्ड हमारे नियंत्रण में नहीं हैं।','गोपनीयता और सुरक्षा'],
    te: ['గోప్యతా రక్షణ','నా వివరాలను ఇప్పుడే తొలగించు','వ్యక్తిగత వివరాలు, ఫలితాలు తొలగించబడ్డాయి.','ఖాతా లేదా జీతం అప్‌లోడ్ అవసరం లేదు. పేజీ విడిచినప్పుడు లేదా 5 నిమిషాల నిష్క్రియ తర్వాత వివరాలు తొలగుతాయి. డౌన్‌లోడ్‌లు, పరికరం/బ్రౌజర్ రికార్డులు మా నియంత్రణలో లేవు.','గోప్యత, భద్రత'],
    kn: ['ಗೌಪ್ಯತಾ ರಕ್ಷಣೆ','ನನ್ನ ವಿವರಗಳನ್ನು ಈಗ ಅಳಿಸಿ','ಖಾಸಗಿ ಮಾಹಿತಿ ಮತ್ತು ಫಲಿತಾಂಶ ತೆರವುಗೊಂಡಿವೆ.','ಖಾತೆ ಅಥವಾ ವೇತನ ಅಪ್‌ಲೋಡ್ ಇಲ್ಲ. ಪುಟ ತೊರೆದಾಗ ಅಥವಾ 5 ನಿಮಿಷ ನಿಷ್ಕ್ರಿಯವಾದಾಗ ಮಾಹಿತಿ ತೆರವಾಗುತ್ತದೆ. ಡೌನ್‌ಲೋಡ್ ಮತ್ತು ಸಾಧನ/ಬ್ರೌಸರ್ ದಾಖಲೆಗಳು ನಮ್ಮ ನಿಯಂತ್ರಣದಲ್ಲಿಲ್ಲ.','ಗೌಪ್ಯತೆ ಮತ್ತು ಭದ್ರತೆ']
  };
  let timer = null, lastActivity = Date.now();
  const panel = document.getElementById('privacy-checkpoint');
  function language(){return labels[document.documentElement.lang.split('-')[0]] || labels.en}
  function updateLabels(){
    const l=language();
    if(!panel)return;
    for(const [id,idx] of [['privacy-heading',0],['privacy-clear',1],['privacy-explain',3],['privacy-policy-link',4]])document.getElementById(id).textContent=l[idx];
  }
  function protectInputs(){document.querySelectorAll('input:not([type=checkbox]):not([type=radio]),textarea,form').forEach(x=>x.setAttribute('autocomplete','off'))}
  function clearPrivateData(showMessage=false){
    clearTimeout(timer);timer=null;
    window.dispatchEvent(new Event('namma:clear-private-data'));
    const status=document.getElementById('privacy-status');
    if(status)status.textContent=showMessage?language()[2]:'';
  }
  function activity(){lastActivity=Date.now();clearTimeout(timer);timer=setTimeout(()=>clearPrivateData(true),IDLE_MS)}
  if(panel){document.getElementById('privacy-clear').addEventListener('click',()=>{clearPrivateData(true);activity()});updateLabels();}
  protectInputs();
  new MutationObserver(()=>{protectInputs()}).observe(document.body,{childList:true,subtree:true});
  new MutationObserver(updateLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  for(const event of ['pointerdown','keydown','input','touchstart'])document.addEventListener(event,activity,{passive:true});
  window.addEventListener('pagehide',()=>clearPrivateData());
  window.addEventListener('pageshow',event=>{if(event.persisted)clearPrivateData();activity()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-lastActivity>=IDLE_MS)clearPrivateData(true)});
  activity();
})();

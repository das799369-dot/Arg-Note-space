(function(){
const C=window.Capacitor;
if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
const LN=C.Plugins.LocalNotifications;
if(!LN)return;
const nid=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%2147483000;return h+1};
LN.createChannel({id:'alarm',name:'Alarm',description:'Reminder alarms',importance:5,visibility:1,vibration:true,lights:true,sound:'alarm.wav'}).catch(()=>{});
LN.requestPermissions().catch(()=>{});
let last='';
async function sync(){
 const now=Date.now();
 const list=D.rems.filter(r=>!r.fired&&r.time>now);
 try{
  const p=await LN.getPending();
  if(p.notifications.length)await LN.cancel({notifications:p.notifications.map(n=>({id:n.id}))});
  if(list.length)await LN.schedule({notifications:list.map(r=>({id:nid(r.id),title:'⏰ '+(r.text?r.text.slice(0,40):tr('vn')),body:r.text||tr('vn'),channelId:'alarm',schedule:{at:new Date(r.time),allowWhileIdle:true}}))});
 }catch(e){}
}
setInterval(()=>{const s=JSON.stringify(D.rems.map(r=>[r.id,r.time,r.fired]));if(s!==last){last=s;sync()}},2000);
const _ring=window.ring;
window.ring=function(n){_ring(n);try{LN.removeAllDeliveredNotifications()}catch(e){}};
})();

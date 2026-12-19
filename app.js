import { worklog } from './data.js';
import { proposal } from './proposal.js?v=3';
import { workshop } from './workshop.js?v=4';
import { getLanguage, setLanguage, translate } from './i18n.js?v=2';
import { worklogForLanguage } from './worklog.en.js';
import { proposalForLanguage } from './proposal.en.js?v=2';
import { workshopForLanguage } from './workshop.en.js?v=4';

const app = document.querySelector('#app');
const currentWorklog = () => worklogForLanguage(getLanguage());
const state = { section: 'overview', filteredDays: currentWorklog().days, view: 'list', detailId: null, week: 1, query: '', service: '', status: '', menuOpen: false, eventMenuOpen: false, eventId: 1, workshopMenuOpen: false, workshopChapter: null };
const NAV_ITEMS = [...document.querySelectorAll('.nav-item')];
const esc = (value='') => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
const safeUrl = (value='') => /^https?:\/\//i.test(value) ? esc(value) : '#';
const WORKSHOP_GUIDE_PATHS = {
  vi: new URL('./assets/workshop/ghn-lakehouse-workshop-detailed.md?v=4', import.meta.url),
  en: new URL('./assets/workshop/ghn-lakehouse-workshop-detailed.en.md?v=1', import.meta.url)
};
const WORKSHOP_GUIDE_MENU = [
  { id: 'guide-1', vi: '1. Bắt đầu với Workshop', en: '1. Getting Started with the Workshop' },
  { id: 'guide-2', vi: '2. Bài toán nghiệp vụ và Data Contract', en: '2. Business Problem and Data Contract' },
  { id: 'guide-3', vi: '3. Ingestion Layer', en: '3. Ingestion Layer' },
  { id: 'guide-4', vi: '4. Fast-Path Operational Serving', en: '4. Fast-Path Operational Serving' },
  { id: 'guide-5', vi: '5. Analytical Lakehouse', en: '5. Analytical Lakehouse' },
  { id: 'guide-6', vi: '6. BI và Masking', en: '6. BI and Masking' },
  { id: 'guide-7', vi: '7. Security, Privacy và Governance', en: '7. Security, Privacy and Governance' },
  { id: 'guide-8', vi: '8. Orchestration và vận hành', en: '8. Orchestration and Operations' },
  { id: 'guide-9', vi: '9. Kế hoạch triển khai Workshop', en: '9. Workshop Implementation Plan' },
  { id: '5.9', vi: '10. Kiểm thử', en: '10. Testing' },
  { id: '5.10', vi: '11. Chi phí', en: '11. Costs' },
  { id: '5.11', vi: '12. Dọn dẹp', en: '12. Cleanup' }
];
const workshopGuide = { chapters: {}, loadingLanguages: new Set(), errors: {} };
const statusLabel = s => translate(`daily.status.${s==='in-progress'?'inProgress':s==='completed'?'completed':'planned'}`);
// Ngày học bắt đầu từ 05/10/2026 (Thứ 2), 5 ngày mỗi tuần, cuối tuần nghỉ.
const LEARNING_DATES = (() => {
  const days = [];
  const cursor = new Date(2026, 9, 1);
  while (days.length < 60) {
    if (cursor.getDay() !== 0 && cursor.getDay() !== 6) days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
})();
const WEEKDAY_KEYS = ['sun','mon','tue','wed','thu','fri','sat'];
const pad2 = n => String(n).padStart(2, '0');
function dateForDay(id){const d=LEARNING_DATES[id-1];return d?`${pad2(d.getDate())}/${pad2(d.getMonth()+1)}/${d.getFullYear()}`:''}
function weekdayForDay(id){const d=LEARNING_DATES[id-1];return d?translate(`weekday.${WEEKDAY_KEYS[d.getDay()]}`):''}
const weekOf = id => currentWorklog().weeks.find(w => w.id === id);
// Event URLs share the existing language preference and preserve the hosting base path.
function eventIdFromHash(hash){
  const match=/^#\/events\/([1-3])$/.exec(hash);
  return match?Number(match[1]):null;
}
function syncEventUrl(){
  const hash=window.location.hash;
  if(state.section==='event'){
    const nextHash=`#/events/${state.eventId}`;
    if(hash!==nextHash) window.history.pushState(null,'',nextHash);
  }else if(/^#\/events(?:\/|$)/.test(hash)){
    window.history.pushState(null,'',window.location.pathname+window.location.search);
  }
}
function readEventUrl(){
  const eventId=eventIdFromHash(window.location.hash);
  if(eventId){
    state.eventId=eventId;
    state.section='event';
    state.eventMenuOpen=true;
  }else{
    state.section='overview';
    state.eventMenuOpen=false;
  }
  state.detailId=null;
  state.workshopChapter=null;
  state.menuOpen=false;
  state.workshopMenuOpen=false;
}
window.addEventListener('hashchange',()=>{readEventUrl();render()});

function render(){ syncEventUrl(); document.documentElement.lang=getLanguage(); document.querySelectorAll('[data-i18n]').forEach(element=>element.textContent=translate(element.dataset.i18n)); document.querySelectorAll('[data-i18n-aria-label]').forEach(element=>element.setAttribute('aria-label',translate(element.dataset.i18nAriaLabel))); document.querySelectorAll('[data-i18n-title]').forEach(element=>element.setAttribute('title',translate(element.dataset.i18nTitle))); document.querySelectorAll('[data-language]').forEach(button=>{const active=button.dataset.language===getLanguage();button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))}); const workshopSubmenu=document.querySelector('#workshop-submenu'); if(workshopSubmenu) workshopSubmenu.innerHTML=WORKSHOP_GUIDE_MENU.map(item=>`<button class="week-menu-item" data-workshop-chapter="${item.id}">${esc(item[getLanguage()])}</button>`).join(''); app.innerHTML = state.detailId ? detailTemplate(state.detailId) : pageTemplate(state.section); NAV_ITEMS.forEach(item=>item.classList.toggle('active', item.dataset.section===state.section)); document.querySelector('#daily-log-nav-group')?.classList.toggle('expanded',state.menuOpen); document.querySelector('#daily-log-nav-group .nav-parent')?.setAttribute('aria-expanded',String(state.menuOpen)); document.querySelector('#event-nav-group')?.classList.toggle('expanded',state.eventMenuOpen); document.querySelector('#event-nav-group .nav-parent')?.setAttribute('aria-expanded',String(state.eventMenuOpen)); document.querySelector('#workshop-nav-group')?.classList.toggle('expanded',state.workshopMenuOpen); document.querySelector('#workshop-nav-group .nav-parent')?.setAttribute('aria-expanded',String(state.workshopMenuOpen)); document.querySelectorAll('[data-event-id]').forEach(item=>item.classList.toggle('active',state.section==='event'&&Number(item.dataset.eventId)===state.eventId)); document.querySelectorAll('[data-workshop-chapter]').forEach(item=>item.classList.toggle('active',item.dataset.workshopChapter===state.workshopChapter)); document.querySelectorAll('.nav-plus').forEach(item=>item.replaceChildren(document.createTextNode(item.closest('#workshop-nav-group')?(state.workshopMenuOpen?'－':'＋'):item.closest('#event-nav-group')?(state.eventMenuOpen?'－':'＋'):(state.menuOpen?'－':'＋')))); bind(); window.scrollTo({top:0,behavior:'smooth'}); }
function pageTemplate(section){
  if(section==='overview') return overviewTemplate();
  if(section==='daily-log') return dailyTemplate();
  if(section==='event') return eventTemplate(state.eventId);
  if(section==='blogs') return blogsTemplate();
  if(section==='proposal') return proposalTemplate();
  if(section==='workshop') return workshopTemplate(state.workshopChapter);
  if(section==='self-evaluation') return selfEvaluationTemplate();
  if(section==='sharing-feedback') return sharingFeedbackTemplate();
  if(section==='about') return aboutTemplate();
  return comingTemplate(section);
}
function pageHeader(eyebrow,title,copy){return `<div class="page-header"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1></div><p>${copy}</p></div>`}
function overviewTemplate(){
  const rows=[
    ['overview.fullName','Võ Minh Khôi'],
    ['overview.studentId','23133039'],
    ['overview.class','23133'],
    ['overview.phone','<a href="tel:0898919705">0898919705</a>'],
    ['overview.email','<a href="mailto:23133039@student.hcmute.edu.vn">23133039@student.hcmute.edu.vn</a>'],
    ['overview.university',translate('overview.universityValue')],
    ['overview.program','Data Engineering'],
    ['overview.companyProgram','AWS Vietnam (First Cloud AI Journey, FCAJ)'],
    ['overview.position',translate('overview.positionValue')],
    ['overview.location',translate('overview.locationValue')],
    ['overview.awsRegion','ap-southeast-1 (Singapore)'],
    ['overview.linkedin','<a href="https://www.linkedin.com/in/khoivo299/" target="_blank" rel="noopener">https://www.linkedin.com/in/khoivo299/ ↗</a>']
  ];
  const renderValue=value=>value.startsWith('<a ')?value:esc(value);
  return `<section class="profile-hero"><div class="profile-copy"><div class="eyebrow">${translate('overview.eyebrow')}</div><h1>${translate('overview.title')}<br><em>${translate('overview.titleEmphasis')}</em></h1><p class="hero-lede">${translate('overview.lede')}</p><div class="hero-actions"><button class="btn btn-primary" data-go="daily-log">${translate('overview.openWorklog')}</button></div><div class="profile-status"><span class="profile-status-label">${translate('overview.internshipPeriod')}</span><strong>01/10/2026<br>${translate('overview.dateConnector')} 23/12/2026</strong><span>${translate('overview.regionDescription')}</span></div></div><div class="profile-avatar"><img src="./assets/images/profile/vo-minh-khoi.jpg" alt="${translate('overview.avatarAlt')}"></div></section><section class="profile-section"><div class="section-heading"><div><h2>${translate('overview.profileTitle')}</h2></div></div><div class="profile-table">${rows.map(([key,value])=>`<div class="profile-row"><strong>${translate(key)}</strong><span>${renderValue(value)}</span></div>`).join('')}</div></section><section class="profile-section"><div class="section-heading"><div><h2>${translate('overview.relatedLinks')}</h2></div></div><div class="profile-links"><a href="https://github.com/nguyendinhtanloc-Org/aws-workshop" target="_blank" rel="noopener"><span>${translate('overview.githubWorkshop')}</span><strong>nguyendinhtanloc-Org/aws-workshop ↗</strong></a><a href="https://github.com/VoMinhKhoi299/AWS_Workshop" target="_blank" rel="noopener"><span>${translate('overview.workshopTemplate')}</span><strong>VoMinhKhoi299/AWS_Workshop ↗</strong></a><a href="https://www.facebook.com/groups/awsstudygroupfcj" target="_blank" rel="noopener"><span>${translate('overview.awsStudyGroup')}</span><strong>facebook.com/groups/awsstudygroupfcj ↗</strong></a></div></section>`;
}
function dailyTemplate(){
  const activeWorklog=currentWorklog();
  const selectedWeek=Number(state.week||1), week=activeWorklog.weeks.find(w=>w.id===selectedWeek)||activeWorklog.weeks[0];
  const days=state.filteredDays.filter(d=>d.week===week.id);
  return pageHeader(esc(week.track),`${translate('daily.week')} ${String(week.id).padStart(2,'0')}`,'')+
    `<section class="weekly-summary"><div><h2>${esc(week.title)}</h2><p>${esc(week.description)}</p></div></section>${days.length?weeklyTableTemplate(days):`<div class="empty-state">${translate('daily.empty')}</div>`}`;
}
function weeklyTableTemplate(days){
  return `<div class="weekly-table-wrap"><table class="weekly-table"><thead><tr><th>${translate('daily.date')}</th><th>${translate('daily.content')}</th><th>${translate('daily.services')}</th><th>${translate('daily.labDocuments')}</th><th><span class="sr-only">${translate('daily.notes')}</span></th></tr></thead><tbody>${days.map(d=>`<tr class="day-row"><td><span class="table-day">${dateForDay(d.id)}</span><small class="table-weekday">${weekdayForDay(d.id)}</small></td><td><strong>${esc(d.title)}</strong><small class="topic-week">${translate('daily.week')} ${String(d.week).padStart(2,'0')}, ${esc(d.track)}</small></td><td><div class="tag-list">${d.services.slice(0,4).map(x=>`<span class="tag">${esc(x)}</span>`).join('')}${d.services.length>4?`<span class="tag">+${d.services.length-4}</span>`:''}</div></td><td>${d.labs.length?`<a class="table-link" href="${safeUrl(d.labs[0].url)}" target="_blank" rel="noopener">${esc(d.labs[0].title)} ↗</a>`:`<span class="muted-cell">${translate('daily.sourceNotes')}</span>`}</td><td><button class="note-toggle" data-expand="${d.id}" aria-expanded="false">${translate('daily.readNotes')}</button></td></tr><tr class="notes-row" id="notes-${d.id}" hidden><td></td><td colspan="4"><div class="inline-notes"><div class="inline-notes-heading"><span>${translate('daily.noteDate')} ${dateForDay(d.id)}</span><button class="note-close" data-collapse="${d.id}">${translate('daily.close')}</button></div>${inlineNotes(d)}</div></td></tr>`).join('')}</tbody></table></div>`;
}
function inlineNotes(d){
  const section=(title,items)=>items.length?`<section class="note-section"><h3>${title}</h3>${items.map(item=>`<p>${esc(item)}</p>`).join('')}</section>`:'';
  return `${section(translate('daily.knowledge'),d.knowledge)}${section(translate('daily.practice'),d.practice)}${section(translate('daily.takeaways'),d.takeaways)}${section(translate('daily.cleanup'),d.cleanup)}<div class="inline-note-links">${d.labs.map(l=>`<a href="${safeUrl(l.url)}" target="_blank" rel="noopener">${esc(l.title)} ↗</a>`).join('')}</div>`;
}
function detailTemplate(id){
  const activeDays=currentWorklog().days;
  const d=activeDays.find(x=>x.id===Number(id));
  const prev=activeDays.find(x=>x.id===d.id-1),next=activeDays.find(x=>x.id===d.id+1);
  const section=(title,items)=>items.length?`<section class="content-section"><h2>${title}</h2><ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`:'';
  return `<button class="detail-back" id="back-to-log">${translate('daily.backToLog')}</button><div class="detail-head"><div><div class="eyebrow">${translate('daily.day')} ${d.id}, ${translate('daily.week')} ${d.week}, ${esc(d.track)}</div><h1>${esc(d.title)}</h1><span class="status ${d.status}">${statusLabel(d.status)}</span></div><div class="detail-nav">${prev?`<button class="btn" data-day="${prev.id}">${translate('daily.previous')}</button>`:''}${next?`<button class="btn" data-day="${next.id}">${translate('daily.next')}</button>`:''}</div></div><div class="detail-grid"><div class="detail-content">${section(translate('daily.knowledge'),d.knowledge)}${section(translate('daily.practice'),d.practice)}${section(translate('daily.takeaways'),d.takeaways)}${section(translate('daily.cleanup'),d.cleanup)}</div><aside class="detail-aside"><h3>${translate('daily.awsServices')}</h3><div class="tag-list">${d.services.map(s=>`<span class="tag">${esc(s)}</span>`).join('')}</div><h3 style="margin-top:28px">${translate('daily.labLinks')}</h3><div class="link-stack">${d.labs.map(l=>`<a class="external-link" href="${safeUrl(l.url)}" target="_blank" rel="noopener">${esc(l.title)} ↗</a>`).join('')}</div></aside></div>`;
}
function eventTemplate(eventId=1){
  let template;
  if(getLanguage()==='en'){
    if(eventId===2) template=eventTwoTemplateEn();
    else if(eventId===3) template=eventThreeTemplateEn();
    else template=eventOneTemplateEn();
  }else if(eventId===2) template=eventTwoTemplate();
  else if(eventId===3) template=eventThreeTemplate();
  else template=eventOneTemplate();
  return template.replace('</article>', `${eventEvidenceSection(eventId)}</article>`);
}
function eventEvidenceSection(eventId){
  const events={
    1:{image:'event-1.jpg',name:'AWS Cloud and AI Day Hanoi 2026'},
    2:{image:'event-2.jpg',name:'Internal Knowledge Sharing – AWS CloudOps'},
    3:{image:'event-3.jpg',name:'AI Agents – From Assistance to Autonomy'}
  };
  const event=events[eventId]||events[1];
  const english=getLanguage()==='en';
  const heading=english?'Attendance evidence':'Minh chứng tham dự';
  const caption=english?`Attendance photo for ${event.name}.`:`Ảnh minh chứng tham dự ${event.name}.`;
  return `<section class="event-section event-evidence"><h2>${heading}</h2><figure><img src="./assets/images/events/${event.image}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure></section>`;
}
function eventOneTemplate(){
  const learningSection = `<section class="event-section">
    <h2>2. Chủ đề và kiến thức tiếp thu</h2>
    <p>Nội dung xuyên suốt sự kiện tập trung vào sự kết hợp giữa Cloud Computing và AI, đặc biệt là xu hướng đưa trí tuệ nhân tạo từ giai đoạn thử nghiệm vào ứng dụng thực tế.</p>
    <p>Một trong những chủ đề nổi bật là <strong>Generative AI và Agentic AI</strong>. Nếu Generative AI tập trung vào khả năng tạo ra nội dung như văn bản, hình ảnh hoặc mã nguồn, thì Agentic AI hướng đến việc xây dựng các hệ thống có khả năng tiếp nhận mục tiêu, lập kế hoạch và thực hiện nhiều tác vụ với mức độ tự chủ nhất định. Các phiên chia sẻ làm rõ tiềm năng của AI Agent trong việc tự động hóa quy trình làm việc, hỗ trợ phát triển phần mềm và nâng cao hiệu suất vận hành doanh nghiệp.</p>
    <p>Bên cạnh AI, <strong>Cloud Infrastructure và Modern Application Development</strong> cũng là những nội dung quan trọng. Các phiên trình bày đề cập đến việc xây dựng, mở rộng và hiện đại hóa hệ thống trên nền tảng AWS, cũng như cách sử dụng các dịch vụ Cloud để tối ưu hiệu năng, khả năng mở rộng và tính linh hoạt của ứng dụng. Việc lựa chọn kiến trúc phù hợp ngay từ đầu có ảnh hưởng lớn đến khả năng phát triển lâu dài của một sản phẩm công nghệ.</p>
    <p>Ngoài ra, sự kiện còn đề cập đến <strong>Data Analytics và Cloud Migration</strong>. Đây là hai yếu tố quan trọng trong quá trình chuyển đổi số, giúp doanh nghiệp khai thác dữ liệu hiệu quả hơn, đồng thời từng bước chuyển đổi các hệ thống truyền thống lên môi trường Cloud. Những kiến thức này mở rộng góc nhìn về mối liên hệ giữa dữ liệu, hạ tầng và AI trong một hệ sinh thái công nghệ hoàn chỉnh.</p>
    <p>Điểm đáng chú ý là các nội dung không chỉ dừng lại ở việc giới thiệu công nghệ mới mà còn hướng đến cách triển khai trong thực tế thông qua các tình huống ứng dụng, chia sẻ từ doanh nghiệp và phần trao đổi chuyên môn với các chuyên gia.</p>
  </section>`;
  return pageHeader('Tham gia sự kiện','AWS Cloud and AI Day Hanoi 2026','Tóm tắt nội dung sự kiện và những điều rút ra sau khi tham dự Watch Party tại TP.HCM.')+
  `<article class="event-report"><section class="event-section event-brief"><h2>Brief</h2><div class="event-brief-table-wrap"><table class="event-brief-table"><thead><tr><th scope="col">Hạng mục</th><th scope="col">Nội dung</th></tr></thead><tbody><tr><th scope="row">Tên sự kiện</th><td>AWS Cloud and AI Day Hanoi 2026</td></tr><tr><th scope="row">Thời gian</th><td>29/09/2026</td></tr><tr><th scope="row">Địa điểm</th><td>Bitexco Financial Tower</td></tr><tr><th scope="row">Vai trò</th><td>Người tham dự Watch Party (Watch Party Attendee).</td></tr><tr><th scope="row">Mô tả ngắn</th><td>AWS Cloud and AI Day Hanoi 2026 là sự kiện công nghệ do Amazon Web Services (AWS) tổ chức, tập trung vào các xu hướng Cloud Computing, Generative AI và Agentic AI. Chương trình được theo dõi thông qua Watch Party tại TP.HCM, với các phiên chia sẻ được truyền tải từ sự kiện chính tại Hà Nội; đây là dịp cập nhật kiến thức và tìm hiểu các ứng dụng thực tiễn của Cloud và AI.</td></tr></tbody></table></div></section><section class="event-section"><h2>1. Tổng quan sự kiện</h2><p>AWS Cloud and AI Day Hanoi 2026 là sự kiện công nghệ do Amazon Web Services (AWS) tổ chức, tập trung vào các xu hướng Cloud Computing, Generative AI và Agentic AI. Chương trình kết nối chuyên gia, doanh nghiệp, nhà phát triển và cộng đồng AWS thông qua keynote, technical sessions, workshop, khu vực Expo và giao lưu chuyên môn.</p><p>Nội dung đáng chú ý gồm các chia sẻ từ đại diện AWS, doanh nghiệp và chuyên gia trong ngành, trong đó có Dr. Werner Vogels – CTO của Amazon.com. Watch Party tại TP.HCM giúp cộng đồng phía Nam theo dõi nội dung chính và trao đổi trực tiếp với những người cùng mối quan tâm.</p></section>${learningSection}<section class="event-section"><h2>3. Điểm đáng chú ý</h2><p>Sự kiện là dịp cập nhật góc nhìn về sự phát triển của ngành công nghệ, đặc biệt trong bối cảnh AI đang thay đổi nhanh chóng cách con người làm việc và phát triển sản phẩm.</p><p>Sự chuyển dịch từ việc sử dụng AI như một công cụ hỗ trợ đơn lẻ sang xây dựng các hệ thống Agentic AI cho thấy AI ngày càng có thể tham gia trực tiếp vào quy trình xử lý công việc. Việc ứng dụng AI hiệu quả đòi hỏi không chỉ kỹ năng sử dụng công cụ mà còn cả khả năng tích hợp AI với dữ liệu, hệ thống và hạ tầng Cloud để tạo ra giá trị thực tế.</p><p>Sau sự kiện, việc tiếp tục tìm hiểu AWS, các dịch vụ Cloud và ứng dụng AI trong thực tế sẽ giúp củng cố kiến thức, cập nhật xu hướng và xác định những kỹ năng cần trau dồi trong thời gian tới.</p></section></article>`;
}
function eventTwoTemplate(){
  return pageHeader('Tham gia sự kiện','Internal Knowledge Sharing – AWS CloudOps','Buổi chia sẻ kiến thức nội bộ về các giải pháp và phương pháp vận hành hệ thống trên nền tảng AWS.')+
  `<article class="event-report"><section class="event-section event-brief"><h2>Brief</h2><div class="event-brief-table-wrap"><table class="event-brief-table"><thead><tr><th scope="col">Hạng mục</th><th scope="col">Nội dung</th></tr></thead><tbody><tr><th scope="row">Tên sự kiện</th><td>Internal Knowledge Sharing – AWS CloudOps</td></tr><tr><th scope="row">Thời gian</th><td>12/12/2026</td></tr><tr><th scope="row">Địa điểm</th><td>Bitexco Financial Tower</td></tr><tr><th scope="row">Vai trò</th><td>Người tham dự (Attendee)</td></tr><tr><th scope="row">Mô tả ngắn</th><td>Buổi chia sẻ kiến thức nội bộ về các giải pháp và phương pháp vận hành hệ thống trên nền tảng AWS. Chương trình gồm nhiều phiên trình bày chuyên môn, giúp người tham dự tiếp cận các kiến thức thực tiễn về CloudOps, kiến trúc hệ thống, tính sẵn sàng cao (High Availability) và khả năng phục hồi sau sự cố.</td></tr></tbody></table></div></section>
  <section class="event-section"><h2>1. Tổng quan sự kiện</h2><p>Buổi chia sẻ tập trung vào việc trao đổi kiến thức và kinh nghiệm thực tế trong lĩnh vực Cloud Computing, đặc biệt là cách xây dựng, vận hành và đảm bảo tính ổn định của hệ thống trên nền tảng AWS. Chương trình gồm ba phiên trình bày với các chủ đề khác nhau, mang đến nhiều góc nhìn về việc ứng dụng công nghệ Cloud vào các bài toán thực tế.</p><p>Trong phiên chia sẻ của Builder Khánh với chủ đề <strong>“Build, Break, Heal – Beyond Traditional CloudOps on AWS”</strong>, nội dung xoay quanh sự chuyển đổi từ mô hình CloudOps truyền thống sang phương pháp vận hành chủ động hơn. Thay vì chỉ tập trung xử lý yêu cầu triển khai và khắc phục sự cố, CloudOps cần hướng đến việc chuẩn hóa quy trình, chủ động kiểm thử các tình huống lỗi và xây dựng cơ chế tự phục hồi cho hệ thống.</p></section>
  <section class="event-section"><h2>2. Các chủ đề chính và kiến thức tiếp thu</h2><p>Điểm nổi bật của phiên chia sẻ là mô hình <strong>Build – Break – Heal</strong>, thể hiện ba giai đoạn quan trọng trong quá trình xây dựng và vận hành một hệ thống Cloud có khả năng chịu lỗi.</p><p>Ở giai đoạn <strong>Build</strong>, diễn giả đề cập đến bài toán quá tải trong vận hành khi số lượng đội ngũ phát triển tăng lên nhưng nguồn lực CloudOps vẫn còn hạn chế. Ví dụ, khi 50 lập trình viên cần môi trường phát triển riêng nhưng chỉ có 5 nhân sự CloudOps hỗ trợ, việc tạo và cấu hình môi trường thủ công dễ trở thành nút thắt về thời gian. Giải pháp là chuẩn hóa quy trình và xây dựng các luồng self-service (tự phục vụ) thông qua những công cụ như Backstage, GitHub Actions và Terraform, giúp các nhóm phát triển chủ động khởi tạo môi trường theo quy chuẩn có sẵn.</p><p>Ở giai đoạn <strong>Break</strong>, nội dung tập trung vào việc chủ động tạo ra các tình huống gián đoạn có kiểm soát để kiểm chứng khả năng chịu lỗi của hệ thống. Thay vì giả định hệ thống đang hoạt động ổn định đồng nghĩa với việc có khả năng phục hồi tốt, đội ngũ kỹ thuật cần đặt ra giả thuyết và thực hiện thử nghiệm thực tế. Một ví dụ được trình bày là sử dụng AWS Fault Injection Service (FIS) để chủ động dừng một task trong ECS, sau đó quan sát cách Application Load Balancer chuyển hướng lưu lượng đến các task còn khỏe mạnh và cơ chế tạo task thay thế.</p><p>Ở giai đoạn <strong>Heal</strong>, diễn giả giới thiệu quy trình tự phục hồi gồm bốn bước: <strong>Detect – Decide – Act – Verify</strong>. CloudWatch Alarm được sử dụng để phát hiện dấu hiệu bất thường; EventBridge và Step Functions hỗ trợ điều phối; Lambda kết hợp SSM Automation thực hiện hành động khắc phục; cuối cùng, hệ thống được kiểm tra lại thông qua Health Checks và SLO. Cách tiếp cận này giúp giảm sự phụ thuộc vào xử lý thủ công và rút ngắn thời gian khôi phục dịch vụ.</p><p>Bên cạnh đó, phiên chia sẻ còn đề cập đến kiến trúc <strong>High Availability</strong> trên AWS với các thành phần như VPC Multi-AZ, Application Load Balancer, Auto Scaling, RDS Multi-AZ và Route 53. Việc có các thành phần dự phòng chưa đồng nghĩa hệ thống chắc chắn chịu được sự cố mất toàn bộ một Availability Zone. Do đó, cần xác định rõ các kịch bản lỗi và đánh giá khả năng phục hồi của toàn bộ kiến trúc. Các chỉ số RTO, RPO, SLO và MTTR được giới thiệu để đánh giá mức độ sẵn sàng và hiệu quả khôi phục dịch vụ.</p><p>Một tình huống thực tế khác được minh họa là Health Check phụ thuộc vào cơ sở dữ liệu. Khi Database phản hồi chậm, Health Check có thể báo lỗi dù các máy chủ EC2 vẫn hoạt động bình thường, khiến Auto Scaling Group hiểu nhầm và thay thế cả những instance còn khỏe mạnh. Tình huống này cho thấy tầm quan trọng của việc thiết kế cơ chế giám sát hợp lý, phân biệt lỗi của từng thành phần và lỗi từ các dịch vụ phụ thuộc.</p><p>Cuối phiên, minigame <strong>“Sập hay Sống?”</strong> đưa ra tình huống hệ thống mất một Availability Zone, giúp người tham dự vận dụng kiến thức vừa tiếp thu để đánh giá khả năng duy trì hoạt động của kiến trúc.</p></section>
  <section class="event-section"><h2>3. Tổng kết</h2><p>Phiên chia sẻ mang đến góc nhìn thực tế hơn về vai trò của CloudOps trong việc đảm bảo tính ổn định và khả năng phục hồi của hệ thống. Một hệ thống tốt không chỉ cần hoạt động bình thường mà còn phải có khả năng phát hiện sự cố, duy trì dịch vụ khi một thành phần gặp lỗi và tự phục hồi trong những tình huống được dự đoán trước.</p><p>Cách tiếp cận <strong>Build – Break – Heal</strong> cho thấy khả năng chịu lỗi cần được kiểm chứng thông qua các thử nghiệm thực tế thay vì chỉ dựa trên giả định ban đầu. Những ví dụ như chủ động dừng một ECS task hoặc mô phỏng sự cố mất Availability Zone làm rõ vai trò của việc kiểm thử và đánh giá độ tin cậy trong vận hành Cloud.</p><p>Tình huống Health Check phụ thuộc vào Database cũng cho thấy một cơ chế giám sát chưa được thiết kế hợp lý có thể khiến sự cố trở nên nghiêm trọng hơn. Điều này nhấn mạnh tầm quan trọng của việc hiểu rõ mối quan hệ giữa các thành phần trong hệ thống và xây dựng quy trình phục hồi phù hợp.</p><p>Nhìn chung, phiên chia sẻ giúp củng cố kiến thức về AWS CloudOps, đặc biệt trong các khía cạnh tự động hóa vận hành, nâng cao tính sẵn sàng và cải thiện khả năng phục hồi của hệ thống. Đây cũng là nền tảng hữu ích để tiếp tục tìm hiểu sâu hơn về kiến trúc Cloud và cách ứng dụng các dịch vụ AWS vào những bài toán thực tế.</p></section></article>`;
}
function eventOneTemplateEn(){
  return pageHeader('Events','AWS Cloud and AI Day Hanoi 2026','Summary of the event and key takeaways from the Watch Party in Ho Chi Minh City.')+
  `<article class="event-report"><section class="event-section event-brief"><h2>Brief</h2><div class="event-brief-table-wrap"><table class="event-brief-table"><thead><tr><th scope="col">Category</th><th scope="col">Details</th></tr></thead><tbody><tr><th scope="row">Event name</th><td>AWS Cloud and AI Day Hanoi 2026</td></tr><tr><th scope="row">Date</th><td>29/09/2026</td></tr><tr><th scope="row">Location</th><td>Bitexco Financial Tower</td></tr><tr><th scope="row">Role</th><td>Watch Party Attendee</td></tr><tr><th scope="row">Summary</th><td>A technology event organized by Amazon Web Services (AWS), focused on Cloud Computing, Generative AI and Agentic AI. I followed the event through the Ho Chi Minh City Watch Party, where the main sessions were broadcast from Hanoi.</td></tr></tbody></table></div></section>
  <section class="event-section"><h2>1. Event overview</h2><p>AWS Cloud and AI Day Hanoi 2026 brought together experts, businesses, developers and the AWS community through keynotes, technical sessions, workshops, an Expo area and professional networking. The speakers included AWS representatives, enterprise leaders and industry experts, including Dr. Werner Vogels, Amazon.com's CTO.</p><p>The Ho Chi Minh City Watch Party gave southern Vietnam's community a way to follow the main program and discuss the topics with people who share similar interests.</p></section>
  <section class="event-section"><h2>2. Main topics and takeaways</h2><p>The program centered on the shift of AI from experimentation to real-world use. <strong>Generative AI</strong> creates text, images or code, while <strong>Agentic AI</strong> builds systems that can accept goals, plan actions and execute tasks with a degree of autonomy.</p><p>Cloud infrastructure and modern application development were also key themes. Sessions covered how to build, scale and modernize systems on AWS, and how architecture choices affect performance, scalability and long-term flexibility.</p><p>The event also discussed data analytics and cloud migration, two important elements of digital transformation. These topics showed how data, infrastructure and AI interact within a complete technology ecosystem.</p></section>
  <section class="event-section"><h2>3. Personal reflection</h2><p>The event updated my view of how quickly AI is changing the way people work and build products. The shift from AI as an isolated support tool toward Agentic AI systems means AI can participate more directly in operational workflows.</p><p>Effective AI adoption requires more than prompt or tool skills. It requires integration with data, applications and Cloud infrastructure to create practical value. I want to continue developing AWS and AI skills and learn how to apply them in real projects.</p></section></article>`;
}
function eventTwoTemplateEn(){
  return pageHeader('Events','Internal Knowledge Sharing – AWS CloudOps','An internal session on AWS system operations, reliability and recovery practices.')+
  `<article class="event-report"><section class="event-section event-brief"><h2>Brief</h2><div class="event-brief-table-wrap"><table class="event-brief-table"><thead><tr><th scope="col">Category</th><th scope="col">Details</th></tr></thead><tbody><tr><th scope="row">Event name</th><td>Internal Knowledge Sharing – AWS CloudOps</td></tr><tr><th scope="row">Date</th><td>12/12/2026</td></tr><tr><th scope="row">Location</th><td>Bitexco Financial Tower</td></tr><tr><th scope="row">Role</th><td>Attendee</td></tr><tr><th scope="row">Summary</th><td>An internal knowledge-sharing session on AWS CloudOps, system architecture, High Availability and incident recovery.</td></tr></tbody></table></div></section>
  <section class="event-section"><h2>1. Event overview</h2><p>The session focused on the practical knowledge and experience needed to build, operate and maintain stable systems on AWS. It included multiple technical perspectives on CloudOps and real operational problems.</p><p>Builder Khanh's session, <strong>“Build, Break, Heal – Beyond Traditional CloudOps on AWS”</strong>, explained a shift from reactive CloudOps toward standardization, controlled failure testing and automated recovery.</p></section>
  <section class="event-section"><h2>2. Main topics and takeaways</h2><p>The highlighted model was <strong>Build – Break – Heal</strong>. During <strong>Build</strong>, self-service workflows using Backstage, GitHub Actions and Terraform reduce the manual burden on CloudOps teams while giving developers standardized environments.</p><p>During <strong>Break</strong>, controlled disruption validates resilience. An AWS Fault Injection Service example stopped an ECS task and showed how an Application Load Balancer routes traffic to healthy tasks while ECS replaces the failed task.</p><p>During <strong>Heal</strong>, recovery follows Detect – Decide – Act – Verify. CloudWatch alarms detect anomalies, EventBridge and Step Functions coordinate remediation, Lambda and SSM Automation perform actions, and Health Checks and SLOs verify recovery.</p><p>The session also covered High Availability with VPC Multi-AZ, Application Load Balancer, Auto Scaling, RDS Multi-AZ and Route 53. Having redundant components does not guarantee recovery from a complete Availability Zone failure, so teams must test explicit failure scenarios and evaluate RTO, RPO, SLO and MTTR.</p><p>It also demonstrated a database-dependent Health Check. When the database becomes slow, a health check may fail healthy EC2 instances and trigger unwanted replacements. This showed why monitoring must distinguish component failures from dependency failures.</p></section>
  <section class="event-section"><h2>3. Personal reflection</h2><p>The session gave me a more practical view of CloudOps: a good system must detect failures, preserve service when a component fails and recover from predictable disruption.</p><p>The Build – Break – Heal approach is important because resilience should be proven through controlled experiments rather than assumptions. The ECS task interruption and Availability Zone scenario made the role of reliability testing clear.</p><p>The database-dependent health check example also showed how poor observability design can turn a small issue into a larger incident. I found the session useful for understanding automation, availability and recovery in real AWS architectures.</p></section></article>`;
}
function eventThreeTemplate(){
  return pageHeader('Tham gia sự kiện','AI Agents – From Assistance to Autonomy','Góc nhìn về AI Agent, vòng lặp tự động, ngữ cảnh và mức độ kiểm soát dành cho con người.')+
  `<article class="event-report"><section class="event-section event-brief"><h2>Thông tin sự kiện</h2><div class="event-brief-table-wrap"><table class="event-brief-table"><thead><tr><th scope="col">Hạng mục</th><th scope="col">Nội dung</th></tr></thead><tbody><tr><th scope="row">Tên sự kiện</th><td>AI Agents – From Assistance to Autonomy</td></tr><tr><th scope="row">Thời gian</th><td>19/12/2026</td></tr><tr><th scope="row">Địa điểm</th><td>Bitexco Financial Tower</td></tr><tr><th scope="row">Vai trò</th><td>Người tham dự (Attendee)</td></tr><tr><th scope="row">Mô tả ngắn</th><td>Buổi chia sẻ tập trung vào sự phát triển của AI Agents và xu hướng chuyển đổi từ AI hỗ trợ con người sang các hệ thống AI có khả năng tự thực hiện những nhiệm vụ phức tạp. Nội dung đề cập đến cách thiết kế vòng lặp tự động, quản lý ngữ cảnh, xác minh kết quả, lựa chọn mô hình phù hợp và cân bằng giữa tính tự chủ của AI với khả năng kiểm soát của con người.</td></tr></tbody></table></div></section>
  <section class="event-section"><h2>1. Tổng quan sự kiện</h2><p>Buổi chia sẻ mang đến góc nhìn về sự thay đổi trong cách con người sử dụng AI, đặc biệt là sự chuyển dịch từ các công cụ AI chỉ phản hồi theo yêu cầu sang AI Agents có khả năng chủ động thực hiện một chuỗi nhiệm vụ. Thay vì chỉ đưa ra câu trả lời hoặc đề xuất, Agent có thể sử dụng công cụ, thực hiện hành động, quan sát kết quả và tự điều chỉnh cho đến khi đạt được mục tiêu.</p><p>Bên cạnh tiềm năng nâng cao năng suất, diễn giả cũng đặt ra những vấn đề quan trọng về độ tin cậy, bảo mật, khả năng kiểm soát và trách nhiệm khi trao cho AI nhiều quyền tự chủ hơn. Đây là những yếu tố cần được cân nhắc khi đưa AI vào môi trường doanh nghiệp và các hệ thống thực tế.</p></section>
  <section class="event-section"><h2>2. Các chủ đề chính và kiến thức tiếp thu</h2>
  <h3>2.1. AI Agents và Loop Engineering</h3><p>Loop Engineering là cách thiết kế vòng lặp để AI Agent có thể tự thực hiện và cải thiện kết quả mà không cần con người liên tục đưa ra prompt mới.</p><p>Vòng lặp cơ bản gồm bốn giai đoạn: <strong>Act – Observe – Adjust – Repeat</strong>. Agent thực hiện một hành động, quan sát kết quả, điều chỉnh khi phát hiện vấn đề và tiếp tục lặp lại cho đến khi đạt mục tiêu. Điều quan trọng là mục tiêu và điều kiện dừng phải được xác định cụ thể, thay vì yêu cầu chung chung như “cải thiện hệ thống” mà cần có tiêu chí có thể kiểm chứng.</p>
  <h3>2.2. Context Engineering – Cung cấp đúng ngữ cảnh</h3><p>Khả năng của AI Agent không chỉ phụ thuộc vào mô hình mà còn phụ thuộc vào chất lượng ngữ cảnh được cung cấp. Context Engineering tập trung vào việc tổ chức thông tin, quy tắc, kiến thức và công cụ cần thiết để Agent hiểu đúng nhiệm vụ.</p><p>Skills, MCP Integrations và CLAUDE.md giúp Agent tiếp cận hướng dẫn và công cụ phù hợp. Việc lưu trữ những quyết định quan trọng cũng giúp duy trì tính nhất quán giữa nhiều phiên làm việc.</p><p>Một thông điệp đáng chú ý là: <strong>More context is not always better. The right context at the right time is.</strong> Cần cung cấp ngữ cảnh phù hợp đúng thời điểm thay vì cung cấp quá nhiều thông tin một cách máy móc.</p>
  <h3>2.3. Tính tự chủ và khả năng kiểm soát AI</h3><p>Khi AI có thể tự thực hiện nhiều công việc, cần xác định Agent được trao bao nhiêu quyền hạn. Chạy code trong môi trường sandbox giúp tăng khả năng thực thi nhưng vẫn giới hạn phạm vi ảnh hưởng khi xảy ra lỗi; ngược lại, thực thi mà không có môi trường cách ly có thể tạo ra nhiều rủi ro.</p><p>Diễn giả cũng đề cập đến khoảng cách giữa khả năng tạo ra kết quả và khả năng xác minh kết quả. Khi một mô hình vừa tạo ra kết quả vừa tự đánh giá chính kết quả đó, tính độc lập của quá trình kiểm chứng sẽ là một câu hỏi cần cân nhắc.</p><p>Một hướng tiếp cận là dùng các mô hình AI khác nhau để đánh giá đầu ra của nhau, kết hợp với tiêu chí kiểm tra và cơ chế phê duyệt phù hợp. Software Factory được trình bày như một ví dụ về nhiều Agent phối hợp, có xác minh tự động và các điểm kiểm soát dành cho con người.</p>
  <h3>2.4. Lựa chọn mô hình và vai trò của con người</h3><p>Trong phần hỏi đáp, diễn giả đề cập đến Model Router để chọn mô hình phù hợp với từng nhiệm vụ. Amazon Bedrock và Azure AI Foundry là những nền tảng hỗ trợ định tuyến và lựa chọn mô hình dựa trên yêu cầu cụ thể.</p><p>Không có một mô hình hoặc cách dùng AI phù hợp cho mọi trường hợp. Các lĩnh vực nhạy cảm như y tế, bảo mật và khoa học sự sống cần độ chính xác, quyền riêng tư và khả năng kiểm chứng cao hơn, trong khi tác vụ ít rủi ro có thể linh hoạt hơn.</p><p>Vai trò con người vẫn quan trọng trong việc xác định yêu cầu, chọn mô hình, thiết lập giới hạn bảo vệ và quyết định dữ liệu được chia sẻ với AI. Nếu AI đảm nhận quá nhiều công việc cơ bản, con người có thể dần mất đi trải nghiệm thực tế để nhận biết kết quả sai.</p></section>
  <section class="event-section"><h2>3. Cảm nhận cá nhân</h2><p>Qua buổi chia sẻ, em nhận thấy tiềm năng của AI không chỉ nằm ở khả năng trả lời câu hỏi hay hỗ trợ từng tác vụ riêng lẻ, mà còn ở khả năng tự tổ chức và hoàn thành quy trình phức tạp thông qua AI Agents.</p><p>Em đặc biệt ấn tượng với Loop Engineering và cách thiết kế cơ chế kiểm chứng kết quả. Thay vì chấp nhận đầu ra ngay sau một yêu cầu, cần xây dựng quy trình để AI tự quan sát, kiểm tra và điều chỉnh. Tính tự chủ càng cao thì yêu cầu về giới hạn quyền hạn, bảo mật và giám sát càng quan trọng.</p><p>Em cũng rút ra rằng không nên phụ thuộc hoàn toàn vào một mô hình AI. Việc chọn mô hình phù hợp theo từng tác vụ và có cơ chế đánh giá độc lập sẽ giúp nâng cao độ tin cậy. Con người cần duy trì kiến thức chuyên môn để đánh giá kết quả thay vì chỉ tiếp nhận những gì AI tạo ra.</p><p>Nhìn chung, buổi chia sẻ mang đến góc nhìn thực tế về tương lai của AI Agents. <strong>AI có thể ngày càng tự chủ trong việc thực hiện công việc, nhưng con người vẫn cần giữ vai trò định hướng, thiết lập giới hạn và chịu trách nhiệm đối với các quyết định quan trọng.</strong></p></section></article>`;
}
function eventThreeTemplateEn(){
  return pageHeader('Events','AI Agents – From Assistance to Autonomy','Insights into AI agents, autonomous loops, context and human oversight.')+
  `<article class="event-report"><section class="event-section event-brief"><h2>Brief</h2><div class="event-brief-table-wrap"><table class="event-brief-table"><thead><tr><th scope="col">Category</th><th scope="col">Details</th></tr></thead><tbody><tr><th scope="row">Event name</th><td>AI Agents – From Assistance to Autonomy</td></tr><tr><th scope="row">Date</th><td>19/12/2026</td></tr><tr><th scope="row">Location</th><td>Bitexco Financial Tower</td></tr><tr><th scope="row">Role</th><td>Attendee</td></tr><tr><th scope="row">Brief description</th><td>This session explored the evolution of AI Agents and the transition from AI-assisted tasks to autonomous systems capable of executing complex workflows. Key topics included autonomous agent loops, context engineering, result verification, model selection, and the balance between AI autonomy and human oversight.</td></tr></tbody></table></div></section>
  <section class="event-section"><h2>1. Event overview</h2><p>The session provided insights into how AI usage is evolving, particularly the transition from AI tools that simply respond to prompts toward AI Agents capable of independently performing sequences of tasks. Instead of only providing answers or suggestions, an agent can use tools, execute actions, observe outcomes and adjust its behavior until a goal is achieved.</p><p>Alongside the productivity opportunities, the speaker highlighted challenges involving reliability, security, controllability and accountability as AI systems are given greater autonomy. These considerations become especially important when adopting AI in enterprise environments and real-world applications.</p></section>
  <section class="event-section"><h2>2. Key topics and knowledge acquired</h2>
  <h3>2.1. AI Agents and Loop Engineering</h3><p>Loop Engineering is the practice of designing an iterative process that allows AI Agents to execute tasks and improve results without requiring humans to continuously provide new prompts.</p><p>The basic loop consists of <strong>Act – Observe – Adjust – Repeat</strong>. The agent performs an action, observes the outcome, adjusts when problems are detected, and repeats the process until the goal is achieved. Objectives and stopping conditions must be defined clearly, with measurable criteria rather than vague requests.</p>
  <h3>2.2. Context Engineering – Providing the right context</h3><p>An AI Agent's performance depends not only on the model but also on the quality of context it receives. Context Engineering focuses on organizing information, rules, knowledge and tools so the agent understands and completes its tasks.</p><p>Skills, MCP Integrations and CLAUDE.md give agents relevant instructions and access to tools. Persisting important decisions helps maintain consistency across sessions.</p><p>The session emphasized: <strong>More context is not always better. The right context at the right time is.</strong> The goal is to provide relevant context when needed instead of adding excessive information indiscriminately.</p>
  <h3>2.3. AI autonomy and human control</h3><p>As AI becomes capable of performing more tasks independently, an important question is how much authority an Agent should receive. Running code in a sandbox increases capability while limiting the impact of failure. Executing code without such boundaries introduces greater risk.</p><p>The speaker also highlighted the gap between generating outputs and verifying them. AI can create content or code quickly, but checking correctness still requires effort. If the same model generates and evaluates its own output, the independence and reliability of verification become questionable.</p><p>One possible approach is to use different AI models to evaluate one another, combined with predefined validation criteria and approval mechanisms. The Software Factory model showed how multiple agents can work together with automated verification and human control points.</p>
  <h3>2.4. Model selection and the role of humans</h3><p>During the Q&A, the speaker discussed Model Routing, choosing an AI model based on task requirements. Amazon Bedrock and Azure AI Foundry were mentioned as platforms that support model selection and routing.</p><p>No single model or AI approach suits every situation. Sensitive fields such as healthcare, security and life sciences require stricter standards for accuracy, privacy and verification. Lower-risk tasks may allow more flexibility.</p><p>Humans remain essential for defining requirements, selecting models, establishing safeguards and deciding what information may be shared with AI. AI taking over too many foundational tasks could gradually reduce human practical experience and the ability to recognize incorrect results.</p></section>
  <section class="event-section"><h2>3. Personal reflections</h2><p>This session helped me understand that the real potential of AI goes beyond answering questions or assisting with individual tasks. Its greater value lies in organizing and executing complex workflows through autonomous AI Agents.</p><p>I was particularly interested in Loop Engineering and verification mechanisms. Rather than simply accepting an AI-generated output, we should build processes that allow agents to observe, validate and adjust results. Greater autonomy increases the importance of permissions, security boundaries and oversight.</p><p>I also took away that relying entirely on one AI model is not enough. Selecting models for specific tasks and introducing independent evaluation can improve reliability. People must continue developing technical expertise so they can evaluate AI-generated results rather than accepting them blindly.</p><p>Overall, the session provided valuable perspectives on the future of AI Agents. <strong>AI may become increasingly autonomous in performing tasks, but humans must remain responsible for providing direction, establishing boundaries and making critical decisions.</strong></p></section></article>`;
}
function glueBlogDetailsTemplate(){
  if(getLanguage()==='en') return `<div class="blog-detail-content">
    <h4>AWS Glue - ETL for Beginners</h4>
    <figure class="blog-figure"><img src="./assets/images/blogs/aws-glue-overview.jpg" alt="AWS Glue ETL ecosystem overview" loading="lazy"><figcaption>An overview of AWS Glue and its role in an ETL data pipeline.</figcaption></figure>
    <p>If you are facing the problems described in this post, you are reading the right article. AWS Glue can help address them.</p>
    <h4>What Is AWS Glue?</h4>
    <p>AWS Glue is an AWS ETL service. ETL stands for Extract, Transform, Load. It means:</p>
    <ul><li><strong>Extract:</strong> read data from a source.</li><li><strong>Transform:</strong> clean, convert or reshape the data.</li><li><strong>Load:</strong> write the processed data to a destination.</li></ul>
    <p>The strength of AWS Glue is its serverless model. You do not need to manage servers or install complex processing environments. You configure the data source and processing logic, while AWS provides the environment for the job.</p>
    <h4>Why Use AWS Glue?</h4>
    <p>The traditional EC2 approach requires you to provision and manage compute, while AWS Glue can run a Spark-based job on managed infrastructure.</p>
    <p>Glue is not always cheaper than EC2. Cost depends on the data volume, runtime, number of workers and processing frequency. For batch pipelines that do not run continuously, Glue can reduce operational work and avoid maintaining a dedicated server solely for ETL.</p>
    <h4>Three Core AWS Glue Components</h4>
    <h5>1. Glue Crawler</h5><p>A Crawler scans data, recognizes structures in formats such as CSV, JSON or Parquet, and creates or updates the schema in the Data Catalog. This means you do not need to define the entire table structure manually.</p>
    <h5>2. Glue Job</h5><p>A Job executes your data-processing logic. You can write it in Python or Scala; Spark jobs run in an Apache Spark environment. You focus on processing logic while AWS manages most of the execution infrastructure.</p>
    <h5>3. Glue Data Catalog</h5><p>The Catalog is a central library of metadata, including databases, tables and schemas. Instead of inspecting every file manually, you can look up how the data is organized in the Catalog.</p>
    <h4>How AWS Glue Pricing Works</h4>
    <p>Glue cost depends on the job type, resources, runtime and AWS Region.</p>
    <p>For example, if a job uses 2 DPUs for 30 minutes and the price is $0.44/DPU-hour, the estimate is:</p>
    <p><strong>2 DPUs × 0.5 hours × $0.44 = $0.44 per job</strong></p>
    <p>Running the job 20 times per month would cost approximately <strong>$8.80 per month</strong> for the job component alone.</p>
    <p>This is only an illustration. It does not include Crawler, storage, data transfer or other service charges. Check the AWS Glue price table for your Region before estimating the real budget.</p>
    <h4>Important Considerations</h4>
    <h5>Recommended Practices</h5>
    <p><strong>1. Enable Glue Job Bookmarks.</strong> For incrementally growing data, such as one new file each day, Job Bookmarks help track processed data and avoid reprocessing older data. Configuration and data-source behavior still need to be designed carefully.</p>
    <p><strong>2. Use Parquet when suitable.</strong> Parquet is a columnar storage format that can reduce storage size and improve reads when only selected columns are needed. For large datasets, this can improve performance and reduce processing cost.</p>
    <p><strong>3. Design jobs around the data volume.</strong> Splitting work into smaller jobs does not always reduce cost. Divide the pipeline into meaningful processing stages, monitor runtime and tune resources to balance performance, maintainability and cost.</p>
    <h5>Common Mistakes</h5><p>These should be avoided by validating workload size, source behavior, job configuration and cost assumptions before deployment.</p>
    <h4>When to Use AWS Glue</h4>
    <p><strong>Use Glue when:</strong> the workload is batch-oriented, you need Spark-based ETL and you want to reduce server administration.</p>
    <p><strong>Glue may not be necessary when:</strong> the data volume is small, processing is highly stateful or event-driven, or a simpler service better matches the latency and cost requirements.</p>
    <p>The final choice should follow the data volume, processing frequency, latency requirements and budget—not the assumption that every service is always cheaper or better.</p>
    <h4>Summary</h4>
    <p>AWS Glue is a serverless ETL service that reduces server administration, provides a managed execution environment and supports scalable processing.</p>
    <p>If you need to process batch data without managing servers, AWS Glue is a practical option to evaluate.</p>
    <p>For a visual introduction, AWS provides a basic Glue video: <a href="https://www.youtube.com/watch?v=weWeaM5-EHc" target="_blank" rel="noopener">AWS Glue introduction on YouTube ↗</a></p>
    <p class="blog-tags"><strong>#AWS #Glue #ETL #DataEngineering #Serverless #CloudComputing #DataPipeline #awsstudygroup #fcaicloud #cloudjourney</strong></p>
  </div>`;
  return `<div class="blog-detail-content">
    <h4>AWS Glue - ETL dành cho người mới bắt đầu</h4>
    <figure class="blog-figure"><img src="./assets/images/blogs/aws-glue-overview.jpg" alt="Tổng quan hệ sinh thái AWS Glue trong quy trình ETL" loading="lazy"><figcaption>Tổng quan AWS Glue và vai trò của dịch vụ trong quy trình ETL.</figcaption></figure>
    <p>Nếu bạn đang gặp những vấn đề được mô tả trong bài viết này, chúc mừng bạn đã đọc đúng bài. AWS Glue có thể giúp giải quyết những vấn đề đó.</p>
    <h4>AWS Glue là cái gì?</h4><p>AWS Glue là một dịch vụ ETL của AWS. ETL là viết tắt của Extract, Transform, Load, nghĩa là:</p>
    <ul><li><strong>Extract:</strong> trích xuất dữ liệu từ nguồn.</li><li><strong>Transform:</strong> làm sạch, chuyển đổi hoặc định dạng lại dữ liệu.</li><li><strong>Load:</strong> ghi dữ liệu đã xử lý vào đích.</li></ul>
    <p>Điểm hay của Glue là hoạt động theo kiểu serverless. Bạn không cần tự quản lý server hay cài đặt môi trường xử lý phức tạp. Bạn cấu hình nguồn dữ liệu và logic xử lý, còn AWS cung cấp môi trường để chạy job.</p>
    <h4>Tại sao nên dùng Glue?</h4><p>Cách làm truyền thống trên EC2 yêu cầu bạn tự cung cấp và quản lý tài nguyên tính toán, trong khi AWS Glue có thể chạy job Spark trên hạ tầng được AWS quản lý.</p><p>Glue không phải lúc nào cũng rẻ hơn EC2. Chi phí còn phụ thuộc lượng dữ liệu, thời gian chạy, số worker và tần suất xử lý. Với pipeline batch không chạy liên tục, Glue có thể giảm công sức vận hành và tránh duy trì server riêng cho ETL.</p>
    <h4>Glue có 3 thành phần chính</h4>
    <h5>1. Glue Crawler</h5><p>Crawler quét dữ liệu, nhận diện cấu trúc trong các định dạng như CSV, JSON hoặc Parquet, sau đó tạo hoặc cập nhật schema trong Data Catalog. Nhờ đó, bạn không cần định nghĩa toàn bộ cấu trúc bảng bằng tay.</p>
    <h5>2. Glue Job</h5><p>Job thực thi logic xử lý dữ liệu. Bạn có thể viết bằng Python hoặc Scala; job Spark chạy trong môi trường Apache Spark. Bạn tập trung vào logic xử lý, còn AWS quản lý phần lớn hạ tầng thực thi.</p>
    <h5>3. Glue Data Catalog</h5><p>Catalog là thư viện lưu trữ metadata, bao gồm database, table và schema. Khi cần tra cứu cách dữ liệu được tổ chức, bạn có thể tìm trong Catalog thay vì kiểm tra từng file thủ công.</p>
    <h4>Chi phí sử dụng Glue</h4><p>Chi phí phụ thuộc loại job, tài nguyên sử dụng, thời gian chạy và khu vực AWS.</p><p>Ví dụ, nếu một job sử dụng 2 DPU trong 30 phút với mức giá 0,44 USD/DPU-giờ, chi phí ước tính là:</p><p><strong>2 DPU × 0,5 giờ × 0,44 USD = 0,44 USD/job</strong></p><p>Nếu chạy 20 lần mỗi tháng, chi phí phần job khoảng <strong>8,80 USD/tháng</strong>.</p><p>Đây chỉ là ví dụ minh họa, chưa bao gồm Crawler, lưu trữ, truyền dữ liệu và các khoản phí liên quan. Hãy kiểm tra bảng giá AWS Glue tại khu vực triển khai trước khi ước tính ngân sách.</p>
    <h4>Một số lưu ý khi dùng Glue</h4><h5>Những điều nên làm</h5>
    <p><strong>1. Bật Glue Job Bookmarks.</strong> Nếu dữ liệu tăng dần theo ngày, Job Bookmarks có thể giúp job theo dõi dữ liệu đã xử lý và tránh xử lý lại dữ liệu cũ. Tuy nhiên, cần cấu hình nguồn dữ liệu và logic xử lý phù hợp.</p>
    <p><strong>2. Dùng Parquet thay vì CSV khi phù hợp.</strong> Parquet là định dạng lưu trữ dạng cột, thường giảm dung lượng và tăng hiệu quả đọc khi chỉ cần một số cột nhất định. Với dữ liệu lớn, việc này có thể cải thiện hiệu năng và giảm chi phí xử lý.</p>
    <p><strong>3. Thiết kế job phù hợp với khối lượng dữ liệu.</strong> Chia nhỏ job không nhất thiết tiết kiệm chi phí. Nên chia theo các bước xử lý có ý nghĩa, theo dõi thời gian chạy và tối ưu tài nguyên để cân bằng hiệu năng, khả năng bảo trì và chi phí.</p>
    <h5>Những lỗi thường gặp</h5><p>Cần kiểm tra khối lượng workload, hành vi nguồn dữ liệu, cấu hình job và giả định chi phí trước khi triển khai để tránh các sai lầm vận hành.</p>
    <h4>Khi nào nên dùng Glue?</h4><p><strong>Nên dùng Glue khi:</strong> workload chủ yếu theo batch, cần xử lý Spark-based ETL và muốn giảm công tác quản lý server.</p><p><strong>Không nhất thiết phải dùng Glue khi:</strong> dữ liệu ít, xử lý có tính trạng thái hoặc theo sự kiện, hoặc một dịch vụ đơn giản hơn phù hợp hơn về độ trễ và chi phí.</p><p>Hãy lựa chọn dịch vụ dựa trên khối lượng dữ liệu, tần suất chạy, yêu cầu độ trễ và ngân sách.</p>
    <h4>Tóm lại</h4><p>AWS Glue là dịch vụ ETL serverless giúp giảm công sức quản lý server, cung cấp môi trường thực thi và hỗ trợ mở rộng tài nguyên xử lý theo cấu hình.</p><p>Nếu bạn cần xử lý batch data mà không muốn tự quản lý server, AWS Glue là một lựa chọn đáng để thử.</p><p>Video hướng dẫn cơ bản: <a href="https://www.youtube.com/watch?v=weWeaM5-EHc" target="_blank" rel="noopener">AWS Glue trên YouTube ↗</a></p><p class="blog-tags"><strong>#AWS #Glue #ETL #DataEngineering #Serverless #CloudComputing #DataPipeline #awsstudygroup #fcaicloud #cloudjourney</strong></p>
  </div>`;
}
function glueLambdaBlogDetailsTemplate(){
  if(getLanguage()==='en') return `<div class="blog-detail-content">
    <h4>AWS Glue vs AWS Lambda - Which Should You Choose for ETL?</h4>
    <figure class="blog-figure"><img src="./assets/images/blogs/aws-glue-vs-lambda.jpg" alt="Comparison of AWS Glue and AWS Lambda" loading="lazy"><figcaption>A quick comparison of AWS Glue and AWS Lambda for ETL workloads.</figcaption></figure>
    <p>If you are deciding between AWS Glue and AWS Lambda for data processing, this article gives you a practical comparison.</p>
    <h4>How Glue and Lambda Are Different</h4>
    <p><strong>AWS Lambda</strong> runs code in response to events. A function is triggered when an event arrives, making Lambda suitable for small and fast tasks such as processing a file or calling an API.</p>
    <p><strong>AWS Glue</strong> is an ETL service designed for batch-oriented data pipelines. It uses Apache Spark to handle large datasets, join tables and perform complex transformations.</p>
    <p>In simple terms, Lambda acts like a fast worker for individual small tasks, while Glue is better suited to larger and more complex data jobs.</p>
    <h4>Quick Comparison</h4>
    <div class="blog-comparison-table">
      <table><thead><tr><th>Criterion</th><th>AWS Lambda</th><th>AWS Glue</th></tr></thead><tbody>
        <tr><td>Primary purpose</td><td>Event-driven functions</td><td>Batch ETL and Spark processing</td></tr>
        <tr><td>Data-processing capacity</td><td>Best for small files and lightweight transformations</td><td>Designed for large datasets and distributed processing</td></tr>
        <tr><td>Resource limits</td><td>Up to 10 GB memory, plus 512 MB to 10 GB ephemeral storage</td><td>Configured through worker type and DPU allocation</td></tr>
        <tr><td>Maximum execution time</td><td>15 minutes</td><td>Job runtime is not limited by the Lambda timeout model</td></tr>
        <tr><td>Pricing model</td><td>Requests and execution duration, based on memory</td><td>DPU-hours, plus related services and storage</td></tr>
        <tr><td>Server management</td><td>Fully managed; no servers to provision</td><td>Managed Spark infrastructure; no servers to manage directly</td></tr>
        <tr><td>Programming languages</td><td>Supported Lambda runtimes such as Python and Node.js</td><td>Python and Scala, including Spark APIs</td></tr>
        <tr><td>Implementation complexity</td><td>Usually simple for small event workflows</td><td>Higher setup effort for jobs, sources, schemas and pipeline scheduling</td></tr>
      </tbody></table>
    </div>
    <h4>When to Use AWS Lambda</h4>
    <p>Lambda is a good fit when processing is event-driven, workloads are small, execution stays within 15 minutes and memory limits, and transformation logic is relatively simple.</p>
    <h5>Example</h5><p>An S3 bucket receives a CSV file each day. When a new file arrives, the system validates required fields and writes the result to a database. If the file is small and processing completes within Lambda limits, Lambda is a straightforward choice.</p>
    <h4>When to Use AWS Glue</h4>
    <p>Glue is better suited to batch jobs that process large volumes of data, join tables, perform complex transformations and run Spark workloads.</p>
    <h5>Example</h5><p>Sales data comes from multiple sources. The pipeline joins tables, cleans records, aggregates results by day and loads the output into Amazon Redshift for analysis. With large data volumes and complex transformations, Glue is generally more suitable.</p>
    <h4>Cost Comparison</h4>
    <h5>AWS Lambda</h5><p>Lambda pricing is based on the number of invocations and execution duration, calculated against the configured memory. The monthly Free Tier includes 1 million requests and 400,000 GB-seconds of compute. Small workloads may remain very inexpensive if they stay within applicable limits.</p>
    <h5>AWS Glue</h5><p>Glue Spark jobs are billed in DPU-hours. Cost depends on job type, resources, runtime and Region.</p>
    <p>Illustrative example: 2 DPUs for 30 minutes at an assumed price of $0.44/DPU-hour:</p><p><strong>2 × 0.5 × 0.44 = $0.44 per run</strong></p>
    <p>This is not a universal Glue price quote. Crawler runs and related services may add separate charges.</p>
    <h5>100 CSV files per day, 10 MB each</h5><p>If each file is processed by one Lambda invocation and each run takes 5 seconds, execution time is about 500 seconds per day. Lambda cost may remain low under the Free Tier, but memory use, request count and related services must still be considered.</p><p>Running a separate Glue job for every small file is usually inefficient. If Glue is required, batching the files into one or a few jobs is generally better.</p>
    <h5>One 10 GB file per day</h5><p>A Lambda function should not simply load the entire file into memory. It may exceed memory or timeout limits. The correct approach depends on streaming, distributed processing and the actual data format.</p><p>A 10 GB file does not automatically mean Glue will finish in 5–10 minutes or always cost less. Benchmark against real data and configuration.</p>
    <h4>Common Mistakes</h4>
    <h5>Mistake 1: Using Lambda for large data processing</h5><p>A low Lambda bill does not make it suitable for every large workload. Reading an entire file into memory or exceeding 15 minutes can cause failure. Optimize streaming, split the work or consider Glue for distributed processing.</p>
    <h5>Mistake 2: Using Glue for very small tasks</h5><p>For one small CSV file with a few simple steps, Lambda is often simpler and cheaper. Glue is still appropriate when Spark or a deeper integration with an existing ETL pipeline is required.</p>
    <h5>Mistake 3: Ignoring Glue cost controls</h5><p>Crawlers and Glue jobs do not continuously charge simply because they exist. Cost is driven by executed operations and associated resources. Monitor schedules, runtime and resource configuration to avoid unexpected spend.</p>
    <h4>Summary</h4>
    <p><strong>Choose Lambda when:</strong> processing is event-driven, data is small, transformations are simple and execution fits within Lambda limits.</p>
    <p><strong>Choose Glue when:</strong> data is large, processing is batch-oriented and Spark-based joins or complex transformations are required.</p>
    <p>If uncertain, start by measuring data size, runtime, complexity and frequency. Lambda is often the simpler starting point for small workloads. Glue becomes more appropriate as data volume and processing complexity grow.</p>
    <p>For more detail, watch: <a href="https://www.youtube.com/watch?v=b7KzJcXY4TQ" target="_blank" rel="noopener">AWS Glue vs AWS Lambda on YouTube ↗</a></p>
    <p class="blog-tags"><strong>#AWS #Glue #Lambda #ETL #DataEngineering #Serverless #CloudComputing #DataPipeline #awsstudygroup #fcaicloud #cloudjourney</strong></p>
  </div>`;
  return `<div class="blog-detail-content">
    <h4>AWS Glue vs AWS Lambda - Chọn cái nào cho công việc ETL của bạn?</h4>
    <figure class="blog-figure"><img src="./assets/images/blogs/aws-glue-vs-lambda.jpg" alt="So sánh AWS Glue và AWS Lambda" loading="lazy"><figcaption>So sánh nhanh AWS Glue và AWS Lambda cho bài toán ETL.</figcaption></figure>
    <p>Nếu bạn đang phân vân giữa AWS Glue và AWS Lambda khi xử lý dữ liệu, bài viết này sẽ giúp bạn chọn công cụ phù hợp theo từng trường hợp.</p>
    <h4>Glue và Lambda khác nhau ở đâu?</h4><p><strong>AWS Lambda</strong> chạy code theo sự kiện. Function được kích hoạt khi có trigger, phù hợp với tác vụ nhỏ và nhanh như xử lý một file hoặc gọi API.</p><p><strong>AWS Glue</strong> là dịch vụ ETL dành cho pipeline xử lý dữ liệu theo batch. Glue dùng Apache Spark để xử lý dữ liệu lớn, join nhiều bảng và thực hiện các phép biến đổi phức tạp.</p><p>Nói đơn giản, Lambda giống nhân viên xử lý nhanh từng việc nhỏ, còn Glue phù hợp với công việc dữ liệu lớn và phức tạp.</p>
    <h4>So sánh nhanh Glue và Lambda</h4>
    <div class="blog-comparison-table">
      <table><thead><tr><th>Tiêu chí</th><th>AWS Lambda</th><th>AWS Glue</th></tr></thead><tbody>
        <tr><td>Mục đích chính</td><td>Chạy function theo sự kiện</td><td>ETL theo batch và xử lý Spark</td></tr>
        <tr><td>Khả năng xử lý dữ liệu</td><td>Tốt cho file nhỏ và biến đổi nhẹ</td><td>Phù hợp dữ liệu lớn và xử lý phân tán</td></tr>
        <tr><td>Giới hạn tài nguyên</td><td>Tối đa 10 GB RAM và 512 MB–10 GB ephemeral storage</td><td>Tùy chọn qua worker type và DPU</td></tr>
        <tr><td>Thời gian chạy tối đa</td><td>15 phút</td><td>Không bị giới hạn theo mô hình timeout của Lambda</td></tr>
        <tr><td>Cách tính phí</td><td>Theo số lần gọi và thời gian thực thi, dựa trên bộ nhớ</td><td>Theo DPU-giờ, cùng các dịch vụ liên quan</td></tr>
        <tr><td>Quản lý server</td><td>Không cần tự quản lý server</td><td>Hạ tầng Spark do AWS quản lý</td></tr>
        <tr><td>Ngôn ngữ lập trình</td><td>Các runtime được Lambda hỗ trợ như Python và Node.js</td><td>Python và Scala với Spark APIs</td></tr>
        <tr><td>Độ phức tạp triển khai</td><td>Thường đơn giản với workflow theo sự kiện</td><td>Cần cấu hình job, nguồn dữ liệu, schema và lịch chạy</td></tr>
      </tbody></table>
    </div>
    <h4>Khi nào nên dùng Lambda?</h4><p>Lambda phù hợp khi xử lý theo sự kiện, dữ liệu nhỏ, phép biến đổi đơn giản và công việc hoàn thành trong giới hạn 15 phút, bộ nhớ và chi phí.</p><h5>Ví dụ thực tế</h5><p>Một S3 bucket nhận file CSV mỗi ngày. Khi có file mới, hệ thống kiểm tra các trường bắt buộc rồi ghi kết quả vào database. Nếu file đủ nhỏ và xử lý hoàn thành trong giới hạn Lambda, Lambda là lựa chọn đơn giản.</p>
    <h4>Khi nào nên dùng Glue?</h4><p>Glue phù hợp với batch job xử lý khối lượng lớn, join bảng, biến đổi phức tạp và workload Spark.</p><h5>Ví dụ thực tế</h5><p>Dữ liệu bán hàng đến từ nhiều nguồn. Pipeline join các bảng, làm sạch dữ liệu, aggregate theo ngày và ghi kết quả vào Amazon Redshift để phân tích. Khi dữ liệu lớn và phép biến đổi phức tạp, Glue thường phù hợp hơn.</p>
    <h4>So sánh chi phí</h4>
    <h5>AWS Lambda</h5><p>Lambda tính tiền theo số lần gọi và thời gian thực thi, dựa trên bộ nhớ cấp phát. Free Tier hàng tháng gồm 1 triệu request và 400.000 GB-giây. Tác vụ nhỏ có thể có chi phí rất thấp nếu nằm trong hạn mức áp dụng.</p>
    <h5>AWS Glue</h5><p>Job Spark của Glue tính theo DPU-giờ. Chi phí phụ thuộc loại job, tài nguyên, thời gian chạy và AWS Region.</p><p>Ví dụ minh họa: 2 DPU trong 30 phút với đơn giá giả định 0,44 USD/DPU-giờ:</p><p><strong>2 × 0,5 × 0,44 = 0,44 USD/lần chạy</strong></p><p>Đây không phải báo giá phổ quát. Crawler và các dịch vụ liên quan có thể phát sinh chi phí riêng.</p>
    <h5>100 file CSV mỗi ngày, mỗi file 10 MB</h5><p>Nếu mỗi file được Lambda xử lý bằng một lần gọi và mỗi lần chạy 5 giây, tổng thời gian thực thi khoảng 500 giây/ngày. Chi phí có thể thấp trong Free Tier, nhưng vẫn cần tính bộ nhớ, số request và dịch vụ liên quan.</p><p>Chạy riêng một job Glue cho từng file nhỏ thường không tối ưu. Nếu cần Glue, nên gom dữ liệu thành một hoặc vài batch job.</p>
    <h5>Một file 10 GB mỗi ngày</h5><p>Không nên để Lambda đọc toàn bộ file vào RAM. Hàm có thể vượt giới hạn bộ nhớ hoặc timeout. Cách xử lý phụ thuộc streaming, xử lý phân tán và định dạng dữ liệu thực tế.</p><p>Một file 10 GB không tự động có nghĩa Glue xử lý trong 5–10 phút hoặc luôn rẻ hơn. Cần benchmark với dữ liệu và cấu hình thực tế.</p>
    <h4>Những sai lầm thường gặp</h4>
    <h5>Sai lầm 1: Dùng Lambda để xử lý dữ liệu lớn</h5><p>Lambda rẻ không đồng nghĩa phù hợp với mọi workload lớn. Đọc toàn bộ file vào RAM hoặc vượt 15 phút có thể làm function thất bại. Hãy tối ưu streaming, chia nhỏ tác vụ hoặc cân nhắc Glue khi cần xử lý phân tán.</p>
    <h5>Sai lầm 2: Dùng Glue cho việc quá nhỏ</h5><p>Chỉ xử lý một file CSV nhỏ với vài bước đơn giản thì Lambda thường dễ triển khai và tiết kiệm hơn. Glue vẫn phù hợp khi cần Spark hoặc tích hợp sâu với pipeline ETL hiện có.</p>
    <h5>Sai lầm 3: Không kiểm soát chi phí Glue</h5><p>Crawler và job không mặc định chạy liên tục. Chi phí phát sinh theo các hoạt động tính phí và tài nguyên liên quan. Hãy kiểm tra lịch chạy, thời gian thực thi và cấu hình tài nguyên để tránh chi phí ngoài dự kiến.</p>
    <h4>Tóm lại</h4><p><strong>Chọn Lambda khi:</strong> xử lý theo sự kiện, dữ liệu nhỏ, logic đơn giản và công việc nằm trong giới hạn Lambda.</p><p><strong>Chọn Glue khi:</strong> dữ liệu lớn, xử lý theo batch và cần join, Spark hoặc phép biến đổi phức tạp.</p><p>Nếu vẫn phân vân, hãy xác định kích thước dữ liệu, thời gian chạy, độ phức tạp và tần suất. Với workload nhỏ, Lambda thường là điểm khởi đầu hợp lý. Khi nhu cầu xử lý tăng lên, hãy cân nhắc Glue.</p><p>Xem hướng dẫn thêm: <a href="https://www.youtube.com/watch?v=b7KzJcXY4TQ" target="_blank" rel="noopener">AWS Glue vs AWS Lambda trên YouTube ↗</a></p><p class="blog-tags"><strong>#AWS #Glue #Lambda #ETL #DataEngineering #Serverless #CloudComputing #DataPipeline #awsstudygroup #fcaicloud #cloudjourney</strong></p>
  </div>`;
}
function glueBookmarksBlogDetailsTemplate(){
  if(getLanguage()==='en') return `<div class="blog-detail-content">
    <h4>AWS Glue Bookmarks - Processing Incremental Data without Extra Cost</h4>
    <figure class="blog-figure"><img src="./assets/images/blogs/aws-glue-bookmarks.jpg" alt="AWS Glue Job Bookmarks reset, rewind and incremental load workflow" loading="lazy"><figcaption>An overview of AWS Glue Job Bookmarks and incremental loads.</figcaption></figure>
    <p>If you run a Glue job every day and the job keeps reprocessing all old data, AWS Glue Job Bookmarks can help.</p>
    <h4>The Problem with Daily Data Processing</h4>
    <p>Consider an S3 bucket that receives a new CSV file each day. A Glue Job processes the bucket every night. Without a bookmark, the job may read and process the entire bucket on every run. Data volume grows from day 1 to day 30, 60 and 90, which can increase runtime and cost.</p>
    <h4>What Are Glue Bookmarks?</h4>
    <p>Glue Bookmarks track processing progress across job runs. For supported sources such as Amazon S3, a bookmark helps the job recognize data that has already been processed and avoid reading it again in later runs.</p>
    <p>It acts like a notebook: the job records the previous processing state so the next run can continue with new data. However, bookmarks do not guarantee exactly-once processing for every pipeline. Source configuration, output writing and failure handling still need to be designed carefully.</p>
    <h4>Why Use Job Bookmarks?</h4>
    <h5>Without bookmarks</h5><ul><li>The job may read all accumulated data again.</li><li>Runtime may grow as data accumulates.</li><li>Processing cost may increase.</li></ul>
    <h5>With bookmarks</h5><ul><li>The job may skip files already processed according to the bookmark state.</li><li>Later runs read less data.</li><li>Runtime and cost may decrease when the pipeline mainly processes new data.</li></ul>
    <p>For example, a pipeline processes 100 MB of new log data each day. Without bookmarks, day 30 may require processing about 3 GB. With a correctly configured bookmark, day 30 may need to read only 100 MB of new data. Actual runtime still depends on job startup, resources, file structure and transformations.</p>
    <h4>How Glue Bookmarks Work</h4>
    <p>Bookmarks are managed per Glue Job. For S3 sources, the state helps Glue determine which files should be read on the next run.</p>
    <ol><li>Configure the job to enable bookmarks.</li><li>The job reads supported source data and applies transformations.</li><li>After a successful run and bookmark update, Glue stores the progress state.</li><li>The next run uses that state to determine which data to read.</li></ol>
    <p>Bookmarks do not record every data row or every processing timestamp in the same way for every source. Their behavior depends on the source and supported connector. Enabling bookmarks also does not replace recovery logic for failed runs.</p>
    <h4>Bookmark Modes</h4>
    <h5>Disable</h5><p>Turns off bookmarks. The job does not use progress state between runs.</p>
    <h5>Enable</h5><p>Uses and updates bookmark state according to the supported source behavior.</p>
    <h5>Pause</h5><p>Prevents bookmark state from advancing after a run. Existing state can be used to limit the data selected for processing. Pause is useful for controlled reprocessing, but parameters must be configured carefully.</p>
    <p>For pipelines processing continuously growing data, Enable is the usual starting point.</p>
    <h4>Important Operational Notes</h4>
    <p><strong>1. Bookmarks belong to each job.</strong> A new Glue Job does not inherit the bookmark state of another job.</p>
    <p><strong>2. Schema changes do not always require a bookmark reset.</strong> Validate schema compatibility and transformation logic first. Resetting a bookmark can reprocess previously handled data and may create duplicates if output handling is not idempotent.</p>
    <p><strong>3. Bookmark support depends on the source and reader.</strong> S3 and JDBC are supported in some scenarios, but behavior varies by connector, job type and read method. Check AWS documentation for the source used.</p>
    <p><strong>4. Updating an old file does not automatically trigger reprocessing.</strong> A modified file or late-arriving data requires explicit change detection, replay or reconciliation logic.</p>
    <h4>When to Use Glue Bookmarks</h4>
    <p><strong>Recommended for:</strong> incremental S3 data, daily batch jobs, append-only file collections and pipelines that should primarily process new files.</p>
    <p><strong>Consider carefully for:</strong> mutable sources, late corrections, out-of-order updates, schema changes and workloads that require historical reprocessing.</p>
    <p>Bookmarks can be combined with partitioning, data-state control and deliberate replay mechanisms.</p>
    <h4>Cost Comparison</h4>
    <p>Example: 1 GB of new data each day, with a 2-DPU job and an assumed price of $0.44/DPU-hour.</p>
    <h5>Without bookmarks</h5><p>The job reprocesses all accumulated data each day. During 90 days, total input volume is:</p><p><strong>1 + 2 + 3 + ... + 90 = 4,095 GB</strong></p>
    <h5>With bookmarks</h5><p>The job processes only 1 GB of new data each day. On day 90, it processes 1 GB; the 90-day total is:</p><p><strong>90 × 1 GB = 90 GB</strong></p>
    <p>This reduces processed input from 4,095 GB to 90 GB, about <strong>97.8%</strong>. It is a data-volume estimate, not a guaranteed cost reduction. Job startup, resources, transformation complexity and related charges still affect the final bill.</p>
    <p>Bookmarks do not make Glue free. They help avoid repeated work, which may reduce cost when the pipeline is designed correctly.</p>
    <h4>Summary</h4>
    <p>AWS Glue Job Bookmarks are useful for incremental ETL pipelines. Instead of reading the whole dataset every run, a job uses processing state to focus on new data, reducing data reads, runtime and potentially cost.</p>
    <p>Before enabling bookmarks, verify that the source, output and failure recovery logic support the desired behavior.</p>
    <p>For more detail, watch: <a href="https://www.youtube.com/watch?v=A855y2NeDEo" target="_blank" rel="noopener">AWS Glue Job Bookmark tutorial on YouTube ↗</a></p>
    <p class="blog-tags"><strong>#AWS #Glue #GlueBookmarks #ETL #DataEngineering #Serverless #CloudComputing #DataPipeline #awsstudygroup #fcaicloud #cloudjourney</strong></p>
  </div>`;
  return `<div class="blog-detail-content">
    <h4>AWS Glue Bookmarks - Cách xử lý data tăng dần mà không tốn thêm chi phí</h4>
    <figure class="blog-figure"><img src="./assets/images/blogs/aws-glue-bookmarks.jpg" alt="Quy trình Reset, Rewind và tải dữ liệu tăng dần của AWS Glue Job Bookmark" loading="lazy"><figcaption>Tổng quan AWS Glue Job Bookmark và cơ chế tải dữ liệu tăng dần.</figcaption></figure>
    <p>Nếu bạn chạy Glue Job mỗi ngày và job cứ xử lý lại toàn bộ dữ liệu cũ, AWS Glue Job Bookmarks có thể giúp giải quyết vấn đề.</p>
    <h4>Vấn đề khi xử lý dữ liệu mỗi ngày</h4><p>Giả sử một S3 bucket nhận một file CSV mới mỗi ngày và một Glue Job xử lý bucket đó mỗi đêm. Nếu không dùng Bookmarks, job có thể đọc lại toàn bộ bucket mỗi lần chạy. Lượng dữ liệu tích lũy ngày 30, 60 và 90 có thể làm thời gian chạy và chi phí tăng.</p>
    <h4>Glue Bookmarks là gì?</h4><p>Glue Bookmarks theo dõi tiến độ xử lý giữa các lần chạy job. Với nguồn dữ liệu được hỗ trợ, chẳng hạn Amazon S3, bookmark giúp job nhận biết dữ liệu đã xử lý để tránh đọc lại trong các lần chạy tiếp theo.</p><p>Bookmarks giống cuốn sổ ghi chú: job lưu trạng thái lần chạy trước để lần sau tiếp tục với dữ liệu mới. Tuy nhiên, tính năng này không thay thế thiết kế exactly-once cho toàn bộ pipeline. Bạn vẫn cần cấu hình nguồn dữ liệu, ghi kết quả và xử lý lỗi phù hợp.</p>
    <h4>Tại sao nên dùng Bookmarks?</h4><h5>Không dùng Bookmarks</h5><ul><li>Job có thể đọc lại toàn bộ dữ liệu đã tích lũy.</li><li>Thời gian xử lý có thể tăng theo dữ liệu.</li><li>Chi phí xử lý có thể tăng.</li></ul><h5>Có dùng Bookmarks</h5><ul><li>Job có thể bỏ qua file đã xử lý theo trạng thái bookmark.</li><li>Lần chạy sau đọc ít dữ liệu hơn.</li><li>Thời gian và chi phí có thể giảm nếu pipeline chủ yếu xử lý dữ liệu mới.</li></ul><p>Ví dụ, pipeline xử lý 100 MB log mới mỗi ngày. Không dùng bookmark, ngày thứ 30 có thể phải xử lý khoảng 3 GB. Với bookmark cấu hình phù hợp, ngày thứ 30 có thể chỉ đọc 100 MB dữ liệu mới. Thời gian thực tế vẫn phụ thuộc vào job startup, tài nguyên, cấu trúc file và transform.</p>
    <h4>Bookmarks hoạt động như thế nào?</h4><p>Bookmark được quản lý theo từng Glue Job. Với nguồn S3, trạng thái giúp Glue xác định file cần đọc ở lần chạy tiếp theo.</p><ol><li>Cấu hình job bật Bookmarks.</li><li>Job đọc nguồn dữ liệu được hỗ trợ và thực hiện transform.</li><li>Khi chạy thành công và bookmark được cập nhật, Glue lưu trạng thái xử lý.</li><li>Lần sau, job dùng trạng thái đó để xác định dữ liệu cần đọc.</li></ol><p>Bookmarks không ghi chính xác từng dòng dữ liệu hay từng thời điểm cho mọi nguồn. Cách hoạt động phụ thuộc loại nguồn và connector. Bật bookmark cũng không thay thế cơ chế xử lý lại an toàn khi job thất bại.</p>
    <h4>Các chế độ Bookmarks</h4><h5>Disable</h5><p>Tắt Bookmarks. Job không dùng trạng thái xử lý giữa các lần chạy.</p><h5>Enable</h5><p>Bật và cập nhật trạng thái bookmark theo cơ chế của nguồn dữ liệu được hỗ trợ.</p><h5>Pause</h5><p>Tạm dừng cập nhật bookmark. Trạng thái hiện tại có thể được dùng để giới hạn dữ liệu được xử lý mà không lưu trạng thái mới. Chế độ này hữu ích cho kiểm tra và chạy lại có kiểm soát, nhưng cần cấu hình tham số đúng cách.</p><p>Trong pipeline dữ liệu tăng dần, Enable thường là lựa chọn khởi đầu phù hợp.</p>
    <h4>Lưu ý quan trọng khi dùng Bookmarks</h4><p><strong>1. Bookmark được quản lý theo từng Job.</strong> Một job mới không tự kế thừa bookmark của job cũ.</p><p><strong>2. Thay đổi schema không nhất thiết yêu cầu reset.</strong> Hãy kiểm tra schema compatibility và logic transform trước. Reset có thể làm dữ liệu cũ được đọc lại và tạo trùng dữ liệu đầu ra nếu pipeline không xử lý idempotent.</p><p><strong>3. Bookmarks phụ thuộc nguồn dữ liệu và connector.</strong> S3 và JDBC được hỗ trợ trong một số trường hợp, nhưng cách hoạt động khác nhau. Hãy kiểm tra tài liệu AWS theo từng nguồn cụ thể.</p><p><strong>4. File cũ thay đổi không tự động được xử lý lại.</strong> Dữ liệu đã xử lý nhưng sau đó bị sửa hoặc đến muộn cần cơ chế phát hiện thay đổi, replay hoặc đối soát riêng.</p>
    <h4>Khi nào nên dùng Bookmarks?</h4><p><strong>Nên dùng khi:</strong> dữ liệu S3 tăng dần, job chạy batch hàng ngày, file chủ yếu chỉ được thêm mới và pipeline chủ yếu đọc dữ liệu mới.</p><p><strong>Cần cân nhắc khi:</strong> nguồn dữ liệu có thể thay đổi, có bản ghi đến muộn, dữ liệu cập nhật out-of-order, schema thay đổi hoặc workload cần chạy lại lịch sử.</p><p>Có thể kết hợp bookmarks với partitioning, kiểm soát trạng thái dữ liệu và cơ chế xử lý lại có chủ đích.</p>
    <h4>So sánh chi phí</h4><p>Ví dụ: mỗi ngày có thêm 1 GB dữ liệu, job dùng 2 DPU và đơn giá giả định là 0,44 USD/DPU-giờ.</p><h5>Không dùng Bookmarks</h5><p>Job xử lý lại toàn bộ dữ liệu tích lũy mỗi ngày. Trong 90 ngày, tổng dữ liệu cần xử lý là:</p><p><strong>1 + 2 + 3 + ... + 90 = 4.095 GB</strong></p><h5>Có dùng Bookmarks</h5><p>Job chỉ xử lý 1 GB dữ liệu mới mỗi ngày. Ngày thứ 90 vẫn xử lý 1 GB; tổng 90 ngày là:</p><p><strong>90 × 1 GB = 90 GB</strong></p><p>Lượng dữ liệu đầu vào giảm từ 4.095 GB xuống 90 GB, tương đương khoảng <strong>97,8%</strong>. Đây là mức giảm lượng dữ liệu theo kịch bản giả định, không phải cam kết mức giảm chi phí. Job startup, tài nguyên, transform và các chi phí liên quan vẫn ảnh hưởng đến hóa đơn.</p><p>Bookmarks không làm Glue miễn phí. Nó giảm công việc xử lý lặp lại, có thể giúp tiết kiệm chi phí nếu pipeline được thiết kế phù hợp.</p>
    <h4>Tóm lại</h4><p>AWS Glue Job Bookmarks hữu ích cho pipeline ETL xử lý dữ liệu tăng dần. Thay vì đọc lại toàn bộ dữ liệu mỗi lần chạy, job dùng trạng thái xử lý để tập trung dữ liệu mới, giảm dữ liệu đọc, thời gian chạy và có khả năng giảm chi phí.</p><p>Trước khi bật bookmark, hãy kiểm tra nguồn dữ liệu, cách ghi kết quả và cơ chế phục hồi khi job thất bại.</p><p>Xem hướng dẫn thêm: <a href="https://www.youtube.com/watch?v=A855y2NeDEo" target="_blank" rel="noopener">AWS Glue Job Bookmark trên YouTube ↗</a></p><p class="blog-tags"><strong>#AWS #Glue #GlueBookmarks #ETL #DataEngineering #Serverless #CloudComputing #DataPipeline #awsstudygroup #fcaicloud #cloudjourney</strong></p>
  </div>`;
}
function personalBlogDetailsTemplate(){
  if(getLanguage()==='en') return `<div class="blog-detail-content">
    <h4>AWS Emulator: Testing AWS from a Local Environment</h4>
    <h4>1. Do you need real AWS resources to learn AWS?</h4>
    <p>Learning AWS often involves setting up an account, configuring credentials, creating resources and monitoring cost. This is normal for real deployments, but it can make small development experiments unnecessarily slow.</p>
    <p>I see AWS Emulator as a way to keep familiar tools such as AWS CLI and AWS SDK while sending supported API requests to a local HTTPS endpoint instead of the AWS Cloud.</p>
    <h4>2. What is AWS Emulator?</h4>
    <p>AWS Emulator simulates selected AWS APIs on a developer workstation. It is not a mini AWS Cloud and should not be treated as a production replacement. Its main purpose is local development and integration testing.</p>
    <h4>3. How it works</h4>
    <p>The application is configured to connect AWS CLI or AWS SDK to the local endpoint at <code>https://127.0.0.1:9297</code>. For example, a local S3 bucket can be created and a file uploaded with the normal AWS CLI commands:</p>
    <pre><code>aws s3 mb s3://local-getting-started
aws s3 cp hello.txt s3://local-getting-started/
aws s3 ls s3://local-getting-started</code></pre>
    <h4>4. Useful scenarios</h4>
    <h5>Local development</h5><p>Developers can create simulated resources and test application interactions before deploying to AWS.</p>
    <h5>Integration testing</h5><p>The Emulator can test interactions across supported services and run automated checks in CI/CD without provisioning a Cloud account for every run.</p>
    <h5>AI coding agents</h5><p>Tools such as Kiro or Claude Code can create resources and verify behavior through AWS CLI or SDK. The agent receives faster local feedback and can fix issues before deployment to AWS.</p>
    <h4>5. AI agents also helped build AWS Emulator</h4>
    <p>AWS uses Amazon Bedrock AgentCore Runtime Instances, AWS CodePipeline and AWS CodeCommit in a workflow with test writers, issue finders and fixers. Fidelity tests measure compatibility between emulator behavior and real AWS behavior.</p>
    <figure class="blog-figure"><img src="./assets/images/blogs/aws-emulator-agent-workflow.jpeg" alt="AWS Emulator development workflow involving AI agent groups" loading="lazy"><figcaption>AI agents collaborate in AWS Emulator development, from test creation to issue discovery and fixes.</figcaption></figure>
    <h4>6. Limitations</h4>
    <ul><li>Not every AWS API is supported, and fidelity varies by service.</li><li>IAM policies and resource policies are not simulated with complete AWS behavior.</li><li>Resources live only in the Emulator process and are lost when it stops.</li><li>The Emulator maintains limited account and Region state and does not reproduce every cross-account or cross-Region scenario.</li></ul>
    <p>Emulator is best used as an early development environment. IAM, networking, service behavior and performance should still be validated against AWS before production.</p>
    <h4>7. Cost</h4>
    <p>AWS Emulator itself has no additional service charge. AWS fees begin only for real resources deployed to AWS Cloud.</p>
    <h4>8. Personal perspective</h4>
    <p>The main value of AWS Emulator is not simply running AWS APIs locally. It changes how we learn and develop Cloud applications by making interaction testing faster and more accessible.</p>
    <p>I recommend it for students and developers building projects with AWS SDK, AWS CLI, S3, DynamoDB or SQS, while retaining real AWS validation before production.</p>
    <h4>References</h4>
    <ol class="blog-references">
      <li><a href="https://aws.amazon.com/blogs/aws/test-your-applications-against-aws-locally-with-aws-emulator/" target="_blank" rel="noopener">AWS News Blog: Test your applications against AWS locally with AWS Emulator (11/11/2026)</a></li>
      <li><a href="https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html" target="_blank" rel="noopener">AWS Documentation: What is AWS Emulator?</a></li>
      <li><a href="https://docs.aws.amazon.com/emulator/latest/userguide/" target="_blank" rel="noopener">AWS Documentation: AWS Emulator User Guide</a></li>
      <li><a href="https://builder.aws.com/content/3M5B8HRH48zbJT6IJ9r64ZM4uuu/what-if-you-could-run-aws-without-aws" target="_blank" rel="noopener">AWS Builder Center: What If You Could Run AWS Without AWS?</a></li>
    </ol>
  </div>`;
  return `<div class="blog-detail-content">
    <h4>AWS Emulator: Khi có thể thử nghiệm AWS ngay trên laptop</h4>
    <h4>1. Khi học AWS, liệu có nhất thiết phải tạo tài nguyên thật?</h4>
    <p>Một trong những điều mình nhận thấy khi tìm hiểu AWS Cloud là việc thực hành thường đi kèm với khá nhiều thao tác chuẩn bị. Chúng ta cần có AWS Account, cấu hình credentials, tạo tài nguyên, thiết lập quyền truy cập và theo dõi chi phí trong quá trình sử dụng.</p>
    <p>Điều này không có gì bất thường khi triển khai một hệ thống thực tế. Tuy nhiên, đối với những lần thử nghiệm nhỏ, chẳng hạn như kiểm tra một đoạn code có thể ghi dữ liệu vào Amazon S3 hay truy vấn một bảng DynamoDB hay không, việc phải liên tục tạo tài nguyên trên Cloud đôi khi khiến quá trình phát triển trở nên mất thời gian.</p>
    <p>Một vấn đề khác là khi ứng dụng chưa hoàn thiện, mỗi lần thay đổi code chúng ta lại phải chạy thử, kiểm tra kết quả và đôi khi phải triển khai lại để xác định nguyên nhân lỗi.</p>
    <p>Vậy có cách nào để Developer vẫn sử dụng những công cụ quen thuộc của AWS nhưng có thể thử nghiệm ngay trên máy tính cá nhân?</p>
    <p>Ngày 11/11/2026, AWS công bố AWS Emulator, một công cụ cho phép mô phỏng các AWS API trên môi trường local, mở ra một cách tiếp cận mới cho quá trình phát triển và kiểm thử ứng dụng.</p>

    <h4>2. AWS Emulator là gì?</h4>
    <p>AWS Emulator là một công cụ mô phỏng các API của AWS, cho phép Developer xây dựng và kiểm thử ứng dụng trên máy tính cá nhân mà không cần gửi request đến AWS Cloud.</p>
    <p>Điểm đáng chú ý là chúng ta vẫn có thể sử dụng những công cụ vốn quen thuộc như AWS CLI và AWS SDK. Thay vì gửi request đến endpoint của một dịch vụ AWS thực tế, ứng dụng sẽ gửi request đến endpoint local do AWS Emulator cung cấp.</p>
    <p>Nhờ đó, chúng ta có thể thực hiện một số thao tác như tạo S3 bucket, thêm dữ liệu vào DynamoDB hoặc kiểm thử các luồng xử lý mà không cần tạo những tài nguyên tương ứng trên AWS Account.</p>
    <p>Một điểm cần phân biệt: AWS Emulator không phải là phiên bản AWS Cloud thu nhỏ chạy trên laptop. Đây là môi trường mô phỏng hành vi của các AWS API được hỗ trợ, phục vụ chủ yếu cho việc phát triển và kiểm thử.</p>

    <h4>3. AWS Emulator hoạt động như thế nào?</h4>
    <p>Để dễ hình dung, hãy xem xét một ứng dụng sử dụng Amazon S3 để lưu trữ file và Amazon DynamoDB để quản lý thông tin.</p>
    <p>Trong môi trường AWS thông thường, ứng dụng sẽ sử dụng AWS SDK để gửi request đến các dịch vụ tương ứng. Những request này được xử lý bởi hạ tầng AWS và kết quả được trả về cho ứng dụng.</p>
    <p>Với AWS Emulator, quy trình thay đổi ở một điểm quan trọng: nơi tiếp nhận request. Thay vì tạo một S3 bucket trên AWS Console, chúng ta có thể sử dụng AWS CLI:</p>
    <pre><code>aws s3 mb s3://local-getting-started</code></pre>
    <p>Upload một file:</p>
    <pre><code>aws s3 cp hello.txt s3://local-getting-started/</code></pre>
    <p>Và kiểm tra nội dung bucket:</p>
    <pre><code>aws s3 ls s3://local-getting-started/</code></pre>
    <p>Các lệnh trên vẫn sử dụng AWS CLI như bình thường. Điểm khác biệt là môi trường thực thi đã được cấu hình để gửi request đến AWS Emulator.</p>
    <p>Theo hướng dẫn của AWS, Emulator mặc định cung cấp HTTPS endpoint tại địa chỉ <code>https://127.0.0.1:9297</code>. Điều này có nghĩa là chúng ta có thể bắt đầu thử nghiệm một số chức năng AWS mà không phải triển khai ứng dụng lên một môi trường Cloud thực tế.</p>

    <h4>4. Những khả năng đáng chú ý</h4>
    <h5>4.1. Local Development</h5>
    <p>Đây là khả năng mình thấy hữu ích nhất đối với những người mới học AWS. Thông thường, khi xây dựng một ứng dụng sử dụng S3 hoặc DynamoDB, Developer cần có môi trường tương ứng để kiểm tra hoạt động của ứng dụng.</p>
    <p>Với AWS Emulator, chúng ta có thể tạo các tài nguyên mô phỏng và kiểm tra quá trình tương tác ngay trên máy tính. Nhờ đó, Developer có thể phát hiện lỗi sớm hơn trước khi đưa ứng dụng lên môi trường AWS thực tế.</p>
    <h5>4.2. Integration Testing</h5>
    <p>Một ứng dụng thực tế hiếm khi chỉ sử dụng một dịch vụ duy nhất. Chẳng hạn, một hệ thống upload file có thể sử dụng Amazon S3 để lưu trữ dữ liệu và Amazon SQS để đưa các công việc xử lý vào hàng đợi.</p>
    <p>Thay vì chỉ kiểm tra từng chức năng riêng lẻ, Developer có thể sử dụng AWS Emulator để kiểm thử những luồng tương tác giữa các dịch vụ được hỗ trợ. Điều này đặc biệt hữu ích khi muốn phát hiện lỗi trong quá trình truyền dữ liệu hoặc xử lý request giữa các thành phần của ứng dụng.</p>
    <p>Ngoài ra, AWS Emulator cũng có thể được sử dụng trong CI/CD để tự động chạy các bài kiểm thử mà không cần tạo AWS Account hoặc provisioning tài nguyên Cloud cho từng lần chạy.</p>
    <h5>4.3. Hỗ trợ AI Coding Agent</h5>
    <p>Một điểm khá thú vị là AWS Emulator được thiết kế để hoạt động cùng các AI Coding Agent. Hiện nay, những công cụ như Kiro hay Claude Code có thể hỗ trợ Developer viết code, tạo cấu trúc dự án và triển khai các chức năng khá nhanh.</p>
    <p>Tuy nhiên, sau khi AI tạo ra code, chúng ta vẫn cần một môi trường để kiểm tra xem những gì được tạo ra có thực sự hoạt động hay không. AWS Emulator giúp giải quyết một phần vấn đề này.</p>
    <p>Developer có thể yêu cầu AI Agent tạo một DynamoDB table, thêm một bản ghi và thực hiện truy vấn lại dữ liệu. Agent có thể thực hiện các thao tác đó thông qua AWS CLI hoặc SDK được cấu hình kết nối với Emulator.</p>
    <p>Thay vì phải triển khai ứng dụng lên AWS sau mỗi lần chỉnh sửa, AI Agent có thể nhận phản hồi từ môi trường local và tiếp tục sửa lỗi. Theo mình, đây là một hướng phát triển đáng chú ý: AI không chỉ hỗ trợ viết code mà còn có thể tham gia vào vòng lặp kiểm thử và cải thiện sản phẩm.</p>

    <h4>5. AWS Emulator cũng được xây dựng với sự tham gia của AI Agent</h4>
    <p>Không chỉ hỗ trợ AI trong quá trình phát triển phần mềm, chính AWS Emulator cũng là một ví dụ về cách AWS ứng dụng AI Agent trong hoạt động kỹ thuật. Theo bài viết giới thiệu của AWS, Emulator được xây dựng và duy trì thông qua các Agent sử dụng Amazon Bedrock AgentCore Runtime Instances, AWS CodePipeline và AWS CodeCommit.</p>
    <p>Quy trình này được chia thành nhiều nhóm nhiệm vụ:</p>
    <ul>
      <li><strong>Test writers:</strong> viết các tình huống AWS thực tế và xác minh chúng với AWS.</li>
      <li><strong>Issue finders:</strong> chạy lại kiểm thử trên Emulator và ghi nhận những trường hợp chưa hoạt động.</li>
      <li><strong>Fixers:</strong> xử lý từng issue và đưa thay đổi qua merge gate gồm build, review, security và fidelity.</li>
    </ul>
    <figure class="blog-figure">
      <img src="./assets/images/blogs/aws-emulator-agent-workflow.jpeg" alt="Quy trình AWS Emulator với các nhóm Test writers, Issue finders và Fixers cùng làm việc trên repository CodeCommit" loading="lazy">
      <figcaption>Quy trình phối hợp giữa các AI Agent trong phát triển AWS Emulator, từ viết kiểm thử đến phát hiện issue và sửa lỗi.</figcaption>
    </figure>
    <p>Đáng chú ý, AWS còn sử dụng các bài kiểm thử Fidelity để đánh giá mức độ tương thích giữa Emulator và AWS thực tế. Điều này cho thấy AI Agent không chỉ được sử dụng như một công cụ hỗ trợ lập trình thông thường. Khi kết hợp với quy trình kiểm thử và kiểm soát chất lượng, nhiều Agent có thể cùng tham gia vào một vòng đời phát triển phần mềm phức tạp.</p>

    <h4>6. AWS Emulator có thể thay thế AWS Cloud hoàn toàn không?</h4>
    <p>Đây là điều mình nghĩ mọi người cần lưu ý trước khi sử dụng. Mặc dù AWS Emulator mang lại nhiều tiện ích cho quá trình phát triển, công cụ này không được thiết kế để thay thế AWS Cloud hoặc phục vụ các workload production.</p>
    <p>Một số giới hạn quan trọng bao gồm:</p>
    <ul>
      <li><strong>Không phải mọi AWS API đều được hỗ trợ đầy đủ.</strong> Mức độ tương thích thay đổi tùy dịch vụ và API operation; AWS công bố chỉ số Fidelity để kiểm tra mức hỗ trợ.</li>
      <li><strong>Không mô phỏng đầy đủ IAM.</strong> Emulator không đánh giá IAM policies và resource-based policies như AWS thực tế. Một request bị AWS từ chối do thiếu quyền có thể vẫn được Emulator chấp nhận, vì vậy không nên dùng Emulator để đánh giá độ an toàn của cấu hình quyền.</li>
      <li><strong>Tài nguyên chỉ tồn tại trong môi trường Emulator.</strong> Tài nguyên được lưu trong bộ nhớ máy tính và bị xóa khi Emulator dừng. Mỗi Emulator chỉ duy trì một account và một Region về trạng thái tài nguyên, không mô phỏng đầy đủ cross-account hoặc cross-Region.</li>
    </ul>
    <p>Chính vì vậy, mình nghĩ nên xem AWS Emulator như một môi trường phát triển và kiểm thử ban đầu. Trước khi đưa ứng dụng vào production, chúng ta vẫn cần kiểm tra lại trên AWS thực tế, đặc biệt là các vấn đề liên quan đến IAM, networking, service behavior và hiệu năng.</p>

    <h4>7. Chi phí sử dụng</h4>
    <p>Một trong những điểm hấp dẫn của công cụ này là AWS Emulator không có phí dịch vụ bổ sung. Developer có thể sử dụng Emulator để phát triển và kiểm thử ứng dụng trên máy cá nhân. Chi phí AWS chỉ phát sinh đối với những tài nguyên thực tế khi triển khai lên AWS Cloud.</p>
    <p>Đối với sinh viên hoặc những người mới tiếp cận AWS, đây là một lợi thế đáng kể vì có thể thử nghiệm nhiều ý tưởng mà không phải tạo tài nguyên Cloud cho mọi lần kiểm tra. Tuy nhiên, cần nhớ rằng không nên nhầm việc miễn phí sử dụng Emulator với việc mọi hoạt động sử dụng AWS đều miễn phí. Khi triển khai ứng dụng lên môi trường AWS thực tế, các dịch vụ vẫn áp dụng mức giá tương ứng.</p>

    <h4>8. Góc nhìn cá nhân: Học Cloud không chỉ là biết cách triển khai lên Cloud</h4>
    <p>Điều mình thấy đáng chú ý ở AWS Emulator không đơn thuần là việc có thể chạy một số AWS API trên máy cá nhân. Giá trị lớn hơn nằm ở việc thay đổi cách chúng ta tiếp cận quá trình học và phát triển ứng dụng Cloud.</p>
    <p>Khi mới tìm hiểu AWS, chúng ta thường tập trung vào việc làm sao tạo được EC2, cấu hình S3 hay triển khai một ứng dụng lên môi trường Cloud. Nhưng ở góc độ phát triển phần mềm, việc hiểu cách ứng dụng tương tác với các dịch vụ AWS, kiểm thử những tương tác đó và phát hiện lỗi trước khi triển khai cũng quan trọng không kém.</p>
    <p>AWS Emulator không thay thế trải nghiệm thực hành trên AWS Console, cũng không giúp chúng ta hiểu hết những vấn đề về hạ tầng Cloud. Tuy nhiên, công cụ cung cấp thêm một môi trường để thử nghiệm, kiểm tra và hoàn thiện ứng dụng trước khi sử dụng tài nguyên thực tế.</p>
    <p>Đặc biệt, trong bối cảnh AI Coding Agent ngày càng tham gia sâu vào quá trình phát triển phần mềm, một công cụ cho phép Agent tự kiểm tra các thao tác AWS ngay trên môi trường local có thể giúp rút ngắn đáng kể vòng lặp phát triển.</p>
    <p>Theo mình, AWS Emulator là một công cụ đáng để sinh viên và Developer tìm hiểu, đặc biệt khi xây dựng những dự án có sử dụng AWS SDK, AWS CLI hoặc các dịch vụ như S3, DynamoDB và SQS.</p>

    <h4>Tham khảo</h4>
    <ol class="blog-references">
      <li><a href="https://aws.amazon.com/blogs/aws/test-your-applications-against-aws-locally-with-aws-emulator/" target="_blank" rel="noopener">AWS News Blog: Test your applications against AWS locally with AWS Emulator (11/11/2026)</a></li>
      <li><a href="https://docs.aws.amazon.com/emulator/latest/userguide/what-is-service.html" target="_blank" rel="noopener">AWS Documentation: What is AWS Emulator?</a></li>
      <li><a href="https://docs.aws.amazon.com/emulator/latest/userguide/" target="_blank" rel="noopener">AWS Documentation: AWS Emulator User Guide</a></li>
      <li><a href="https://builder.aws.com/content/3M5B8HRH48zbJT6IJ9r64ZM4uuu/what-if-you-could-run-aws-without-aws" target="_blank" rel="noopener">AWS Builder Center: What If You Could Run AWS Without AWS?</a></li>
    </ol>
  </div>`;
}
function blogsTemplate(){
  const blogs=[
    {
      title:'AWS Emulator',
      pageUrl:'https://www.facebook.com/share/p/1DXaFMwEPS/',
      date:'18/12/2026',
      postUrl:'https://www.facebook.com/share/p/1DXaFMwEPS/',
      content:'AWS Emulator mang đến một cách tiếp cận mới trong quá trình phát triển ứng dụng trên AWS, cho phép Developer mô phỏng và kiểm thử các AWS API ngay trên máy tính cá nhân mà không cần kết nối đến AWS Cloud. Bài viết sẽ giới thiệu cách hoạt động, những khả năng nổi bật, ứng dụng trong Local Development và CI/CD, cũng như cách AWS sử dụng các AI Agent để xây dựng và cải thiện chính công cụ này. Qua đó, khám phá cách AWS Emulator góp phần thay đổi quy trình phát triển và kiểm thử ứng dụng Cloud trong thời đại AI.',
      personal:true
    },
    {
      title:'3.1 - Blog 1: AWS Glue - ETL dành cho người mới bắt đầu',
      pageUrl:'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/3-blogsposted/3.1-blog1/',
      date:'28/10/2026 (Tuần 4)',
      postUrl:'https://www.facebook.com/share/p/1CkAXpZ1RC/',
      content:'Giới thiệu khái niệm ETL Serverless với AWS Glue, so sánh AWS Glue với EC2 truyền thống, phân tích 3 thành phần cốt lõi (Glue Crawler, Glue Job, Glue Data Catalog), cách tính chi phí theo DPU và các lưu ý thực tế cho người mới bắt đầu.',
      glueBlog:true
    },
    {
      title:'3.2 - Blog 2: AWS Glue vs AWS Lambda - Chọn cái nào cho công việc ETL của bạn?',
      pageUrl:'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/3-blogsposted/3.2-blog2/',
      date:'11/11/2026 (Tuần 6)',
      postUrl:'https://www.facebook.com/share/p/1MEdvLQcVQ/',
      content:'So sánh chi tiết AWS Glue và AWS Lambda theo 8 tiêu chí (mục đích, khả năng xử lý, giới hạn RAM 10 GB / timeout 15 phút của Lambda, cách tính phí, độ phức tạp), bài toán chi phí với ví dụ thực tế (100 file 10 MB vs 1 file 10 GB) và những sai lầm thường gặp khi chọn công cụ ETL.',
      glueLambdaBlog:true
    },
    {
      title:'3.3 - Blog 3: AWS Glue Bookmarks - Cách xử lý data tăng dần mà không tốn thêm chi phí',
      pageUrl:'https://nguyendinhtanloc-org.github.io/ndtloc_fcaj/3-blogsposted/3.3-blog3/',
      date:'26/11/2026 (Tuần 9)',
      postUrl:'https://www.facebook.com/share/p/1K4y4j7XvK/',
      content:'Giải quyết bài toán xử lý dữ liệu tích lũy hàng ngày bằng AWS Glue Job Bookmarks, phân tích cơ chế hoạt động, 3 chế độ (Enable, Disable, Pause), bài toán so sánh lượng dữ liệu xử lý trong 90 ngày (giảm từ 4.095 GB xuống 90 GB ~ 97,8%) và 4 lưu ý quan trọng khi vận hành thực tế.',
      glueBookmarksBlog:true
    },

  ];
  if(getLanguage()==='en'){
    const enBlogs=blogs.map((blog,index)=>index===0?{
      ...blog,title:'AWS Emulator',date:'18/12/2026',content:'AWS Emulator introduces a new way to develop applications on AWS by allowing developers to simulate and test supported AWS APIs directly from a local machine, without connecting to AWS Cloud. This article explains how it works, its key uses in local development and CI/CD, and how AWS uses AI agents to build and improve the tool.'
    }:{
      ...blog,
      title:index===1?'1 - Blog 1: AWS Glue - ETL for Beginners':index===2?'2 - Blog 2: AWS Glue vs AWS Lambda - Which Should You Choose for ETL?':'3 - Blog 3: AWS Glue Bookmarks - Processing Incremental Data without Extra Cost',
      date:index===1?'28/10/2026 (Week 4)':index===2?'11/11/2026 (Week 6)':'26/11/2026 (Week 9)',
      content:index===1?'Introduces serverless ETL with AWS Glue, compares AWS Glue with traditional EC2-based processing, explains Glue Crawler, Glue Job and Glue Data Catalog, and discusses DPU-based pricing and practical considerations for beginners.':index===2?'Compares AWS Glue and AWS Lambda across 8 criteria, including purpose, processing capacity, Lambda limits (10 GB RAM and 15-minute timeout), pricing and complexity. It also uses real examples to compare costs for 100 small files and one 10 GB file, and identifies common ETL tool-selection mistakes.':'Explains how AWS Glue Job Bookmarks process growing daily datasets incrementally. It covers Enable, Disable and Pause modes, compares 90-day data processing volume (4,095 GB down to 90 GB, about 97.8%), and shares four operational considerations.'
    });
    return pageHeader('Technical Blogs','Blogs Posted','')+
      `<article class="blog-report"><section class="blog-overview"><h2>Overview</h2><p>This collection brings together three technical blogs about AWS Data Engineering (AWS Glue and AWS Lambda for ETL) that I wrote and published with the AWS Study Group community during the FCAJ internship.</p><p><strong>Requirement:</strong> At least 3 blog posts (completed: 3/3).</p></section><section class="blog-list"><h2>Published Blogs</h2>${enBlogs.map(blog=>`<article class="blog-entry"><h3><a href="${safeUrl(blog.pageUrl)}" target="_blank" rel="noopener">${esc(blog.title)} ↗</a>${blog.personal?'<span class="blog-personal-label">Personal blog</span>':''}</h3><dl class="blog-meta"><div><dt>Published</dt><dd>${esc(blog.date)}</dd></div><div><dt>Platform</dt><dd>AWS Study Group community (Facebook)</dd></div><div><dt>Post link</dt><dd><a href="${safeUrl(blog.postUrl)}" target="_blank" rel="noopener">${esc(blog.postUrl)}</a></dd></div></dl><p>${esc(blog.content)}</p><details class="blog-details"><summary>Details</summary>${blog.personal?personalBlogDetailsTemplate():blog.glueBlog?glueBlogDetailsTemplate():blog.glueLambdaBlog?glueLambdaBlogDetailsTemplate():blog.glueBookmarksBlog?glueBookmarksBlogDetailsTemplate():'<div class="blog-detail-content"><p>Full article content will be added later.</p></div>'}</details></article>`).join('')}</section></article>`;
  }
  return pageHeader('Các bài Blog kỹ thuật','Blogs Posted - Các Bài Blog Đã Đăng','')+
    `<article class="blog-report"><section class="blog-overview"><h2>Tổng Quan</h2><p>Phần này tổng hợp chuỗi 3 bài blog chuyên đề Data Engineering trên AWS (AWS Glue &amp; AWS Lambda cho bài toán ETL) mà tôi đã biên soạn và đăng tải lên cộng đồng AWS Study Group trong quá trình thực tập FCAJ.</p><p><strong>Yêu cầu:</strong> Tối thiểu 3 bài blog (Đã hoàn thành 3/3).</p></section><section class="blog-list"><h2>Danh Sách Blogs Đã Đăng</h2>${blogs.map(blog=>`<article class="blog-entry"><h3><a href="${safeUrl(blog.pageUrl)}" target="_blank" rel="noopener">${esc(blog.title)} ↗</a>${blog.personal?'<span class="blog-personal-label">Blog cá nhân</span>':''}</h3><dl class="blog-meta"><div><dt>Ngày đăng</dt><dd>${esc(blog.date)}</dd></div><div><dt>Nền tảng</dt><dd>Cộng đồng AWS Study Group (Facebook)</dd></div><div><dt>Link bài đăng</dt><dd><a href="${safeUrl(blog.postUrl)}" target="_blank" rel="noopener">${esc(blog.postUrl)}</a></dd></div></dl><p>${esc(blog.content)}</p><details class="blog-details"><summary>Chi tiết</summary>${blog.personal?personalBlogDetailsTemplate():blog.glueBlog?glueBlogDetailsTemplate():blog.glueLambdaBlog?glueLambdaBlogDetailsTemplate():blog.glueBookmarksBlog?glueBookmarksBlogDetailsTemplate():'<div class="blog-detail-content"><p>Nội dung chi tiết sẽ được bổ sung sau.</p></div>'}</details></article>`).join('')}</section></article>`;
}
function proposalTemplate(){
  const p=proposalForLanguage(getLanguage());
  const table=(headers,rows)=>`<div class="proposal-table-wrap"><table class="proposal-table"><thead><tr>${headers.map(header=>`<th>${esc(header)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const list=items=>`<ul>${items.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>`;
  const headings=getLanguage()==='en'
    ?{proposal:'Team proposal',summary:'1. Project overview and solution',context:'2. Context and problems',goals:'3. Goals and scope',architecture:'4. Overall solution architecture',layers:'Data layers',components:'Core components',timeline:'5. Implementation plan and timeline',domains:'Team domains',milestones:'Key milestones',costs:'6. Budget and cost estimate',principles:'Cost-control principles',risks:'7. Risks and mitigations',references:'References',included:'In scope',excluded:'Out of scope',goalsLabel:'Goals',decisions:'Architecture principles',cost:'Estimated monthly platform cost'}
    :{proposal:'Đề tài nhóm',summary:'1. Tổng quan bài toán và giải pháp',context:'2. Bối cảnh và vấn đề cần giải quyết',goals:'3. Mục tiêu và phạm vi',architecture:'4. Kiến trúc giải pháp tổng thể',layers:'Các lớp dữ liệu',components:'Các thành phần chính',timeline:'5. Kế hoạch và Timeline thực hiện',domains:'Phân công theo domain',milestones:'Các mốc triển khai chính',costs:'6. Dự toán ngân sách và chi phí',principles:'Nguyên tắc kiểm soát chi phí',risks:'7. Rủi ro và phương án giảm thiểu',references:'Tài liệu tham khảo',included:'Trong phạm vi',excluded:'Ngoài phạm vi',goalsLabel:'Mục tiêu',decisions:'Các nguyên tắc kiến trúc',cost:'Chi phí ước tính toàn hệ thống'};
  const locale=getLanguage()==='en';
  return pageHeader(headings.proposal,p.title,p.vietnameseTitle)+
    `<article class="proposal-report"><div class="proposal-meta">${p.metadata.map(item=>`<div><span>${esc(item.label)}</span><strong>${item.url?`<a href="${safeUrl(item.url)}" target="_blank" rel="noopener">${esc(item.value)} ↗</a>`:esc(item.value)}</strong></div>`).join('')}</div>
    <section class="proposal-section"><h2>${headings.summary}</h2><p>${esc(p.summary.description)}</p>${table(p.summary.headers,p.summary.rows)}<h3>${headings.decisions}</h3><ol>${p.summary.decisions.map(item=>`<li>${esc(item)}</li>`).join('')}</ol></section>
    <section class="proposal-section"><h2>${headings.context}</h2><p>${esc(p.context.description)}</p>${list(p.context.points)}</section>
    <section class="proposal-section"><h2>${headings.goals}</h2><h3>${headings.goalsLabel}</h3>${list(p.goals)}<h3>${headings.included}</h3>${list(p.inScope)}<h3>${headings.excluded}</h3>${list(p.outOfScope)}</section>
    <section class="proposal-section"><h2>${headings.architecture}</h2><div class="proposal-figures">${p.figures.map(figure=>`<figure><img src="${esc(figure.src)}" alt="${esc(figure.alt)}" loading="lazy"><figcaption>${esc(figure.caption)}${figure.downloadUrl?`<br><a href="${safeUrl(figure.downloadUrl)}" target="_blank" rel="noopener">${esc(figure.downloadLabel)} ↗</a>`:''}</figcaption></figure>`).join('')}</div><h3>${headings.layers}</h3>${table(p.architecture.headers,p.architecture.rows)}<h3>${headings.components}</h3>${p.components.map(component=>`<h4>${esc(component.title)}</h4>${list(component.details)}`).join('')}</section>
    <section class="proposal-section"><h2>${headings.timeline}</h2>${table(p.timeline.headers,p.timeline.rows)}<h3>${headings.domains}</h3>${table(locale?['Domain','Project-wide responsibility']:['Domain','Phạm vi trách nhiệm dự án'],p.teamDomains)}<h3>${headings.milestones}</h3>${list(p.milestones)}</section>
    <section class="proposal-section"><h2>${headings.costs}</h2>${table(p.costs.headers,p.costs.rows)}<p class="proposal-cost">${esc(p.summary.cost)}</p><h3>${headings.principles}</h3>${list(p.costPrinciples)}</section>
    <section class="proposal-section"><h2>${headings.risks}</h2>${table(p.risks.headers,p.risks.rows)}</section>
    <section class="proposal-section proposal-references"><h2>${headings.references}</h2><ul>${p.references.map(reference=>`<li><a href="${safeUrl(reference.url)}" target="_blank" rel="noopener">${esc(reference.label)} ↗</a></li>`).join('')}</ul><a href="${safeUrl(p.sourceUrl)}" target="_blank" rel="noopener">${locale?'Open source Proposal ↗':'Mở Proposal nguồn ↗'}</a></section></article>`;
}
function workshopTable(headers,rows){return `<div class="workshop-table-wrap"><table class="workshop-table"><thead><tr>${headers.map(header=>`<th>${esc(header)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}
function workshopList(block){
  const tag=block.ordered?'ol':'ul';
  const start=block.start?` start="${block.start}"`:'';
  return `<${tag}${start}>${block.items.map(item=>`<li>${esc(item)}</li>`).join('')}</${tag}>`;
}
function workshopBlockTemplate(block){
  if(block.type==='paragraph') return `<p>${esc(block.text)}</p>`;
  if(block.type==='list') return workshopList(block);
  if(block.type==='table') return workshopTable(block.headers,block.rows);
  if(block.type==='code') return `<pre><code>${esc(block.text)}</code></pre>`;
  if(block.type==='subheading') return `<h3>${esc(block.text)}</h3>`;
  if(block.type==='note') return `<aside class="workshop-note">${esc(block.text)}</aside>`;
  if(block.type==='link') return `<p><a href="${safeUrl(block.url)}" target="_blank" rel="noopener">${esc(block.label)} ↗</a></p>`;
  if(block.type==='image') return `<figure class="workshop-figure"><img src="${esc(block.src)}" alt="${esc(block.alt)}" loading="lazy"><figcaption>${esc(block.caption)}${block.links?block.links.map(link=>`<br><a href="${safeUrl(link.url)}" target="_blank" rel="noopener">${esc(link.label)} ↗</a>`).join(''):''}</figcaption></figure>`;
  throw new Error(`Unknown workshop content block: ${block.type}`);
}
function loadWorkshopGuide(){
  const language=getLanguage();
  if(workshopGuide.chapters[language]||workshopGuide.loadingLanguages.has(language)||workshopGuide.errors[language]) return;
  workshopGuide.loadingLanguages.add(language);
  delete workshopGuide.errors[language];
  fetch(WORKSHOP_GUIDE_PATHS[language])
    .then(response=>{
      if(!response.ok) throw new Error(`Workshop guide request failed: ${response.status} ${response.statusText}`);
      return response.text();
    })
    .then(markdown=>{
      workshopGuide.chapters[language]=parseWorkshopGuide(markdown);
      workshopGuide.loadingLanguages.delete(language);
      if(state.section==='workshop'&&state.workshopChapter?.startsWith('guide-')&&getLanguage()===language) render();
    })
    .catch(error=>{
      workshopGuide.errors[language]=error;
      workshopGuide.loadingLanguages.delete(language);
      console.error('Unable to load the Workshop guide.',error);
      if(state.section==='workshop'&&state.workshopChapter?.startsWith('guide-')&&getLanguage()===language) render();
    });
}
function parseWorkshopGuide(markdown){
  const headings=[...markdown.matchAll(/^#\s+(\d+)\.\s+(.+)$/gm)];
  const chapters={};
  for(let index=0;index<headings.length;index++){
    const heading=headings[index];
    const number=Number(heading[1]);
    if(number<1||number>9) continue;
    const start=heading.index+heading[0].length;
    const end=headings[index+1]?.index??markdown.length;
    chapters[number]={title:heading[2].trim(),content:markdown.slice(start,end).trim()};
  }
  const missing=Array.from({length:9},(_,index)=>index+1).filter(number=>!chapters[number]);
  if(missing.length) throw new Error(`Workshop guide is missing section(s): ${missing.join(', ')}`);
  return chapters;
}
function renderWorkshopInline(value){
  const tokens=[];
  const preserve=html=>{
    const token=`WORKSHOP_TOKEN_${tokens.length}_END`;
    tokens.push(html);
    return token;
  };
  let text=String(value)
    .replace(/`([^`]+)`/g,(_,code)=>preserve(`<code>${esc(code)}</code>`))
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(_,label,url)=>{
      const href=safeUrl(url);
      return href==='#'?esc(label):preserve(`<a href="${href}" target="_blank" rel="noopener">${esc(label)}</a>`);
    });
  text=esc(text)
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g,'<em>$1</em>');
  return text.replace(/WORKSHOP_TOKEN_(\d+)_END/g,(_,index)=>tokens[Number(index)]??'');
}
function renderMermaidFlowchart(source){
  const lines=source.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  const direction=lines.shift()?.match(/^flowchart\s+(TD|TB|LR)$/i)?.[1].toUpperCase();
  if(!direction) throw new Error('Unsupported Mermaid flowchart direction.');
  const nodes=new Map();
  const edges=[];
  const parseNode=expression=>{
    const match=expression.trim().match(/^([A-Za-z][A-Za-z0-9_]*)(?:\["([^"]+)"\])?$/);
    if(!match) throw new Error(`Unsupported Mermaid flowchart node: ${expression}`);
    const id=match[1];
    const label=match[2]??id;
    if(match[2]&&nodes.has(id)&&nodes.get(id)!==label) throw new Error(`Conflicting Mermaid node label: ${id}`);
    if(!nodes.has(id)||match[2]) nodes.set(id,label);
    return id;
  };
  for(const line of lines){
    const parts=line.split(/\s*-->\s*/);
    if(parts.length<2) throw new Error(`Unsupported Mermaid flowchart edge: ${line}`);
    const ids=parts.map(parseNode);
    for(let index=0;index<ids.length-1;index++) edges.push([ids[index],ids[index+1]]);
  }
  const targets=new Set(edges.map(([,target])=>target));
  const roots=[...nodes.keys()].filter(id=>!targets.has(id));
  if(roots.length!==1) throw new Error('Mermaid flowchart must have exactly one root node.');
  const childrenById=new Map([...nodes.keys()].map(id=>[id,[]]));
  const parentById=new Map();
  for(const [parent,child] of edges){
    if(parentById.has(child)&&parentById.get(child)!==parent) throw new Error(`Mermaid flowchart node has multiple parents: ${child}`);
    parentById.set(child,parent);
    const children=childrenById.get(parent);
    if(!children.includes(child)) children.push(child);
  }
  const isLinear=direction==='LR'&&[...childrenById.values()].every(children=>children.length<=1);
  if(isLinear){
    const chain=[];
    let current=roots[0];
    while(current&&!chain.includes(current)){
      chain.push(current);
      current=childrenById.get(current)[0];
    }
    if(chain.length!==nodes.size) throw new Error('Mermaid flowchart contains disconnected nodes.');
    const steps=chain.map(id=>`<li class="workshop-flow-node">${renderWorkshopInline(nodes.get(id))}</li>`).join('');
    return `<div class="workshop-flowchart-wrap" role="group" aria-label="Mermaid flowchart"><ol class="workshop-flowchart-row">${steps}</ol></div>`;
  }
  const visited=new Set();
  const renderNode=(id,path=new Set())=>{
    if(path.has(id)) throw new Error(`Cycle in Mermaid flowchart at node: ${id}`);
    visited.add(id);
    const nextPath=new Set(path).add(id);
    const children=childrenById.get(id);
    const childClasses=children.length>1?'workshop-flowchart-children is-branching':'workshop-flowchart-children';
    const childList=children.length?`<ul class="${childClasses}" style="--flow-count:${children.length}">${children.map(child=>renderNode(child,nextPath)).join('')}</ul>`:'';
    return `<li><div class="workshop-flow-node">${renderWorkshopInline(nodes.get(id))}</div>${childList}</li>`;
  };
  const tree=renderNode(roots[0]);
  if(visited.size!==nodes.size) throw new Error('Mermaid flowchart contains disconnected nodes.');
  return `<div class="workshop-flowchart-wrap" role="group" aria-label="Mermaid flowchart"><ul class="workshop-flowchart flowchart-td">${tree}</ul></div>`;
}
function renderWorkshopMarkdown(markdown){
  const lines=markdown.split(/\r?\n/);
  const output=[];
  let paragraph=[];
  let listType=null;
  let listStart=1;
  let listItems=[];
  let quoteLines=[];
  let inCode=false;
  let codeLanguage='';
  let codeLines=[];
  const flushParagraph=()=>{
    if(paragraph.length) output.push(`<p>${renderWorkshopInline(paragraph.join(' '))}</p>`);
    paragraph=[];
  };
  const flushList=()=>{
    if(!listType) return;
    const start=listType==='ol'&&listStart!==1?` start="${listStart}"`:'';
    output.push(`<${listType}${start}>${listItems.map(item=>`<li>${renderWorkshopInline(item)}</li>`).join('')}</${listType}>`);
    listType=null;
    listItems=[];
    listStart=1;
  };
  const flushQuote=()=>{
    if(quoteLines.length) output.push(`<blockquote>${quoteLines.map(line=>`<p>${renderWorkshopInline(line)}</p>`).join('')}</blockquote>`);
    quoteLines=[];
  };
  const flushBlocks=()=>{
    flushParagraph();
    flushList();
    flushQuote();
  };
  const parseTableRow=line=>line.trim().replace(/^\||\|$/g,'').split('|').map(cell=>cell.trim());
  const isTableDivider=line=>parseTableRow(line).length>0&&parseTableRow(line).every(cell=>/^:?-{3,}:?$/.test(cell));
  for(let index=0;index<lines.length;index++){
    const line=lines[index];
    if(inCode){
      if(/^```/.test(line)){
        output.push(codeLanguage==='mermaid'?renderMermaidFlowchart(codeLines.join('\n')):`<pre><code>${esc(codeLines.join('\n'))}</code></pre>`);
        inCode=false;
        codeLanguage='';
        codeLines=[];
      }else codeLines.push(line);
      continue;
    }
    if(/^```/.test(line)){
      flushBlocks();
      inCode=true;
      codeLanguage=line.match(/^```([a-z0-9_-]*)/i)?.[1].toLowerCase()??'';
      continue;
    }
    if(!line.trim()){
      flushBlocks();
      continue;
    }
    const heading=line.match(/^(#{1,6})\s+(.+)$/);
    if(heading){
      flushBlocks();
      const level=heading[1].length;
      output.push(`<h${level}>${renderWorkshopInline(heading[2])}</h${level}>`);
      continue;
    }
    if(line.startsWith('>')){
      flushParagraph();
      flushList();
      quoteLines.push(line.replace(/^>\s?/,''));
      continue;
    }
    const cells=parseTableRow(line);
    if(line.trim().startsWith('|')&&isTableDivider(lines[index+1]||'')){
      flushBlocks();
      const rows=[cells];
      index+=2;
      while(index<lines.length&&lines[index].trim().startsWith('|')){
        rows.push(parseTableRow(lines[index]));
        index++;
      }
      index--;
      const [headers,...body]=rows;
      output.push(`<div class="workshop-table-wrap"><table class="workshop-table"><thead><tr>${headers.map(cell=>`<th scope="col">${renderWorkshopInline(cell)}</th>`).join('')}</tr></thead><tbody>${body.map(row=>`<tr>${headers.map((_,cellIndex)=>`<td>${renderWorkshopInline(row[cellIndex]??'')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if(/^([-*_]\s*){3,}$/.test(line.trim())){
      flushBlocks();
      output.push('<hr>');
      continue;
    }
    const listItem=line.match(/^\s*([-*+]|\d+[.)])\s+(.*)$/);
    if(listItem){
      flushParagraph();
      flushQuote();
      const type=/^\d/.test(listItem[1])?'ol':'ul';
      if(type!==listType){
        flushList();
        listType=type;
        listStart=type==='ol'?Number.parseInt(listItem[1],10)||1:1;
      }
      listItems.push(listItem[2]);
      continue;
    }
    flushList();
    flushQuote();
    paragraph.push(line.trim());
  }
  if(inCode) output.push(codeLanguage==='mermaid'?renderMermaidFlowchart(codeLines.join('\n')):`<pre><code>${esc(codeLines.join('\n'))}</code></pre>`);
  flushBlocks();
  return output.join('\n');
}
function workshopOverviewTemplate(){
  loadWorkshopGuide();
  const w=workshopForLanguage(getLanguage());
  const english=getLanguage()==='en';
  const figure=w.figures[0];
  const menu=WORKSHOP_GUIDE_MENU.map(item=>`<button class="workshop-chapter-card" data-workshop-chapter="${item.id}"><strong>${esc(item[getLanguage()])}</strong></button>`).join('');
  return pageHeader(english?'GHN Logistics Workshop':'Workshop GHN Logistics',w.title,english?'A project-wide guide to the GHN logistics analytics platform.':'Hướng dẫn tổng thể về nền tảng phân tích logistics GHN.')+
    `<article class="workshop-report"><section class="workshop-section"><h2>${english?'Workshop guide':'Nội dung Workshop'}</h2><p>${english?'Follow the project end to end, from business requirements and ingestion through operational serving, the lakehouse, security and deployment. The final three sections cover testing, costs and cleanup.':'Đi theo toàn bộ project, từ yêu cầu nghiệp vụ và ingestion đến operational serving, lakehouse, bảo mật và triển khai. Ba mục cuối dành cho kiểm thử, chi phí và dọn dẹp.'}</p><div class="workshop-figures"><figure class="workshop-figure"><img src="${esc(figure.src)}" alt="${esc(figure.alt)}" loading="lazy"><figcaption>${esc(figure.caption)}</figcaption></figure></div></section><section class="workshop-section"><h2>${english?'Workshop sections':'Các mục Workshop'}</h2><div class="workshop-chapter-list">${menu}</div></section></article>`;
}
function workshopTemplate(chapterId){
  if(!chapterId) return workshopOverviewTemplate();
  const menuItem=WORKSHOP_GUIDE_MENU.find(item=>item.id===chapterId);
  if(!menuItem) throw new Error(`Unknown workshop chapter: ${chapterId}`);
  const english=getLanguage()==='en';
  if(chapterId.startsWith('guide-')){
    loadWorkshopGuide();
    const guide=workshopGuide.chapters[getLanguage()];
    const guideError=workshopGuide.errors[getLanguage()];
    if(guideError) return `<button class="detail-back" data-workshop-overview>${english?'← Workshop overview':'← Tổng quan Workshop'}</button>${pageHeader(english?'Workshop guide':'Hướng dẫn Workshop',esc(menuItem[getLanguage()]),'')}<div class="workshop-note" role="alert">${english?'Unable to load the Workshop guide.':'Không thể tải tài liệu Workshop.'} ${esc(guideError.message||'')}</div>`;
    if(!guide) return `<button class="detail-back" data-workshop-overview>${english?'← Workshop overview':'← Tổng quan Workshop'}</button>${pageHeader(english?'Workshop guide':'Hướng dẫn Workshop',esc(menuItem[getLanguage()]),'')}<p role="status">${english?'Loading Workshop content…':'Đang tải nội dung Workshop…'}</p>`;
    const number=Number(chapterId.slice('guide-'.length));
    const chapter=guide[number];
    const title=english?menuItem.en:chapter.title;
    return `<button class="detail-back" data-workshop-overview>${english?'← Workshop overview':'← Tổng quan Workshop'}</button>`+
      pageHeader(english?`Workshop / Section ${number}`:`Workshop / Mục ${number}`,esc(title),'')+
      `<article class="workshop-report"><section class="workshop-section workshop-guide-content" lang="${english?'en':'vi'}">${renderWorkshopMarkdown(chapter.content)}</section></article>`;
  }
  const w=workshopForLanguage(getLanguage());
  const chapter=w.chapters.find(item=>item.id===chapterId);
  if(!chapter) throw new Error(`Unknown workshop chapter: ${chapterId}`);
  const chapterUrl=`${w.sourceUrl}${chapter.slug}/`;
  if(english) return `<button class="detail-back" data-workshop-overview>← Workshop overview</button>`+
    pageHeader(`Workshop / ${esc(menuItem.en.split('. ')[0])}`,esc(chapter.title),esc(chapter.description))+
    `<article class="workshop-report"><div class="workshop-chapter-content">${chapter.sections.map(section=>`<section class="workshop-section"><h2>${esc(section.title)}</h2>${section.blocks.map(workshopBlockTemplate).join('')}</section>`).join('')}</div><a href="${safeUrl(chapterUrl)}" target="_blank" rel="noopener">Open this chapter on the source site ↗</a></article>`;
  return `<button class="detail-back" data-workshop-overview>← Tổng quan Workshop</button>`+
    pageHeader(`Workshop / Mục ${esc(menuItem.vi.split('. ')[0])}`,esc(chapter.title),esc(chapter.description))+
    `<article class="workshop-report"><div class="workshop-chapter-content">${chapter.sections.map(section=>`<section class="workshop-section"><h2>${esc(section.title)}</h2>${section.blocks.map(workshopBlockTemplate).join('')}</section>`).join('')}</div><a href="${safeUrl(chapterUrl)}" target="_blank" rel="noopener">Mở chương này trên trang nguồn ↗</a></article>`;
}
function selfEvaluationTemplate(){
  const criteria=[
    ['Kiến thức chuyên môn','Trong thời gian thực tập, em củng cố kiến thức AWS và Data Engineering qua các nội dung ETL, Lakehouse, bảo mật dữ liệu và vận hành Cloud.'],
    ['Khả năng tự học & nghiên cứu','Em duy trì thói quen đọc tài liệu, tự thực hành dịch vụ AWS rồi ghi lại kết quả trong worklog, blog và báo cáo.'],
    ['Tính chủ động trong công việc','Khi tiếp nhận nội dung mới, em chủ động theo dõi lộ trình, ghi nhận tiến độ và tìm hiểu thêm để hoàn thành công việc.'],
    ['Kỷ luật & tuân thủ quy định','Việc tuân thủ quy trình, quản lý quyền truy cập, theo dõi chi phí và dọn dẹp tài nguyên luôn được em chú ý trong các buổi thực hành.'],
    ['Kỹ năng giao tiếp','Qua các bài blog, báo cáo và buổi chia sẻ về Cloud, CloudOps, em rèn luyện cách trình bày nội dung rõ ràng và trao đổi chuyên môn.'],
    ['Làm việc nhóm (Teamwork)','Trong nhóm GHN, em đảm nhận vai trò Member 4, tập trung vào Security & Compliance và phối hợp nội dung này với các phần việc chung.'],
    ['Năng lực giải quyết vấn đề','Trước vấn đề phát sinh, em phân tích yêu cầu, cân nhắc phương án AWS và kiểm thử để tìm nguyên nhân, sau đó điều chỉnh hướng xử lý.'],
    ['Đóng góp cho Workshop','Ở Workshop, em đóng góp các nội dung liên quan đến PII, masking, mã hóa và vòng đời dữ liệu trong phạm vi Security & Compliance.']
  ];
  if(getLanguage()==='en'){
    const enCriteria=[
      ['Technical knowledge','During the internship, I strengthened my AWS and Data Engineering knowledge across ETL, Lakehouse, data security and Cloud operations.'],
      ['Ability to learn independently','I kept a steady habit of reading documentation, practicing AWS services and recording outcomes in my worklog, blogs and reports.'],
      ['Initiative at work','When I received new topics, I followed the roadmap, tracked progress and explored further so I could complete the work.'],
      ['Discipline and compliance','I was attentive to process, access control, cost monitoring and resource cleanup throughout the practical sessions.'],
      ['Communication skills','Through blogs, reports and discussions about Cloud and CloudOps, I improved my ability to explain ideas clearly and exchange technical information.'],
      ['Teamwork','In the GHN project team, I worked as Member 4, focusing on Security & Compliance and coordinating with the rest of the team.'],
      ['Problem-solving ability','For issues that arose, I analyzed requirements, considered AWS options and tested hypotheses before adjusting my approach.'],
      ['Workshop contribution','For the Workshop, I contributed PII, masking, encryption and data lifecycle content within the Security & Compliance scope.']
    ];
    return `<div class="page-header evaluation-page-header"><div><div class="eyebrow">Self-evaluation</div><h1>Self-evaluation</h1></div><p>Personal assessment based on the internship worklog, reports, team activities and Workshop.</p></div>`+
      `<section class="self-evaluation"><p class="evaluation-source"><a href="https://hcm-rules.awsfcaj.com/project/content#self-evaluation-t%E1%BB%B1-%C4%91%C3%A1nh-gi%C3%A1" target="_blank" rel="noopener">FCAJ criteria ↗</a></p><div class="evaluation-table-wrap"><table class="evaluation-table"><thead><tr><th scope="col">Criterion</th><th scope="col">Rating</th><th scope="col">Comment</th></tr></thead><tbody>${enCriteria.map(([criterion,comment])=>`<tr><th scope="row">${esc(criterion)}</th><td><strong class="evaluation-rating">Excellent</strong></td><td>${esc(comment)}</td></tr>`).join('')}</tbody></table></div></section>`;
  }
  return `<div class="page-header evaluation-page-header"><div><div class="eyebrow">Self-evaluation</div><h1>Tự đánh giá</h1></div><p>Tự nhận xét dựa trên nhật ký thực tập, các báo cáo, hoạt động nhóm và Workshop.</p></div>`+
    `<section class="self-evaluation"><p class="evaluation-source"><a href="https://hcm-rules.awsfcaj.com/project/content#self-evaluation-t%E1%BB%B1-%C4%91%C3%A1nh-gi%C3%A1" target="_blank" rel="noopener">Tiêu chí FCAJ ↗</a></p><div class="evaluation-table-wrap"><table class="evaluation-table"><thead><tr><th scope="col">Tiêu chí</th><th scope="col">Mức đánh giá</th><th scope="col">Nhận xét</th></tr></thead><tbody>${criteria.map(([criterion,comment])=>`<tr><th scope="row">${esc(criterion)}</th><td><strong class="evaluation-rating">Tốt</strong></td><td>${esc(comment)}</td></tr>`).join('')}</tbody></table></div></section>`;
}
function sharingFeedbackTemplate(){
  if(getLanguage()==='en') return `<div class="page-header sharing-feedback-page-header"><div><div class="eyebrow">Sharing and Feedback</div><h1>Sharing and Feedback</h1></div><p>My experience in the FCAJ program.</p></div>`+
    `<article class="feedback-report"><p class="evaluation-source"><a href="https://hcm-rules.awsfcaj.com/project/content#sharing-and-feedback" target="_blank" rel="noopener">FCAJ criteria ↗</a></p>
      <section class="feedback-section"><h2>My experience with FCAJ</h2><p>FCAJ gave me a structured path from AWS foundations to Data Engineering, security and operations. Recording my work every week helped me see what I had learned and what needed more attention. Events, Workshops and the team project also helped connect technical concepts with real situations.</p></section>
      <section class="feedback-section"><h2>Overall satisfaction</h2><p>I am satisfied with the program. I appreciated the practical roadmap and the opportunities to build, write blogs, join events and collaborate as a team. These experiences helped me understand Cloud technology more clearly and identify the direction I want to continue.</p></section>
      <section class="feedback-section"><h2>Areas for improvement</h2><p>I would find regular feedback sessions and scheduled mentor discussions especially valuable. They could help participants identify gaps earlier, particularly when learning unfamiliar technical topics.</p></section>
      <section class="feedback-section"><h2>Would I recommend FCAJ?</h2><p>Yes. I would recommend FCAJ to friends interested in Cloud because it provides a practical starting path, hands-on experience and exposure to team project work. I would also encourage them to manage their time and keep learning independently.</p></section>
    </article>`;
  return `<div class="page-header sharing-feedback-page-header"><div><div class="eyebrow">Sharing and Feedback</div><h1>Chia sẻ và phản hồi</h1></div><p>Đôi điều về trải nghiệm của em trong chương trình FCAJ.</p></div>`+
    `<article class="feedback-report"><p class="evaluation-source"><a href="https://hcm-rules.awsfcaj.com/project/content#sharing-and-feedback" target="_blank" rel="noopener">Tiêu chí FCAJ ↗</a></p>
      <section class="feedback-section"><h2>Cảm nhận về chương trình thực tập FCAJ</h2><p>Trong thời gian tham gia FCAJ, em có cơ hội học theo lộ trình từ kiến thức nền AWS đến các nội dung về Data Engineering, bảo mật và vận hành. Việc ghi lại công việc mỗi tuần giúp em nhìn rõ những gì đã học và phần nào cần tìm hiểu thêm. Các buổi chia sẻ, workshop và đề tài nhóm cũng giúp em liên hệ kiến thức với những tình huống thực tế.</p></section>
      <section class="feedback-section"><h2>Mức độ hài lòng</h2><p>Em hài lòng với chương trình. Em trân trọng lộ trình học tập đa dạng và cơ hội tự thực hành, viết blog, tham gia sự kiện cũng như phối hợp làm việc nhóm. Những trải nghiệm này giúp em hiểu rõ hơn về lĩnh vực Cloud và hướng phát triển mình muốn tiếp tục theo đuổi.</p></section>
      <section class="feedback-section"><h2>Những điểm có thể cải thiện</h2><p>Nếu có thể, em mong chương trình có thêm các buổi góp ý định kỳ và thời gian trao đổi với mentor về phần thực hành. Nhờ vậy, người học có thể sớm nhận ra nội dung nào cần củng cố, nhất là khi gặp các chủ đề kỹ thuật mới.</p></section>
      <section class="feedback-section"><h2>Có giới thiệu chương trình cho bạn bè không?</h2><p>Có. Em sẽ giới thiệu FCAJ cho những bạn quan tâm đến Cloud vì chương trình giúp người mới có lộ trình để bắt đầu, được thực hành và làm quen với cách phối hợp trong một đề tài nhóm. Em cũng sẽ chia sẻ rằng cần chủ động sắp xếp thời gian và tự tìm hiểu thêm để theo kịp nội dung.</p></section>
    </article>`;
}
function aboutTemplate(){return pageHeader('06 / About','A record, not a claim','Context for reading this site and for extending it later without turning it into a larger application.')+`<div class="about-grid"><article class="about-card"><h2>CloudJourney Field Notes</h2><p>This is a personal AWS learning worklog built from a 55-day report. It keeps the original sequence, titles, lab links and notes while presenting them as an easier reading surface.</p><p>The scope covers AWS foundations, Backend Cloud, Solutions Architect and Data Engineer. Some entries are labs, some are design exercises or reading. They should not all be read as production implementations.</p><p>Primary source: <a href="${safeUrl(worklog.meta.source.url)}" target="_blank" rel="noopener">${worklog.meta.source.title} ↗</a></p></article><article class="about-card"><h2>Extend later</h2><ul><li>Add a new data object in <code>data.js</code>.</li><li>Add a navigation item and page template in <code>app.js</code>.</li><li>Keep status factual: planned, in-progress or completed.</li><li>Report and reflection sections follow the same simple page pattern.</li></ul></article></div><section class="section-block" style="margin-top:28px"><div class="section-heading"><div><div class="eyebrow">Coming later</div><h2>Feedback, Sharing và Event</h2></div></div><div class="coming">Reserved for future notes.<br>Nothing is represented as completed here.</div></section>`}
function comingTemplate(name){return pageHeader('Reserved section',name,'This section is ready to be added when the corresponding data is available.')+`<div class="coming">Coming later</div>`}
function bind(){document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{state.section=b.dataset.go;render()});document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{state.detailId=Number(b.dataset.day);render()});document.querySelectorAll('[data-workshop-chapter]').forEach(b=>b.onclick=()=>{state.workshopChapter=b.dataset.workshopChapter;state.section='workshop';state.detailId=null;state.menuOpen=false;state.eventMenuOpen=false;state.workshopMenuOpen=true;render();document.querySelector('#sidebar')?.classList.remove('open');document.querySelector('#mobile-backdrop')?.classList.remove('open')});document.querySelectorAll('[data-expand]').forEach(b=>b.onclick=()=>{const row=document.querySelector(`#notes-${b.dataset.expand}`);if(row){row.hidden=!row.hidden;b.setAttribute('aria-expanded',String(!row.hidden))}});document.querySelectorAll('[data-collapse]').forEach(b=>b.onclick=()=>{const row=document.querySelector(`#notes-${b.dataset.collapse}`);const toggle=document.querySelector(`[data-expand="${b.dataset.collapse}"]`);if(row){row.hidden=true}if(toggle){toggle.setAttribute('aria-expanded','false')}});document.getElementById('back-to-log')?.addEventListener('click',()=>{state.detailId=null;state.section='daily-log';render()});document.querySelector('[data-workshop-overview]')?.addEventListener('click',()=>{state.workshopChapter=null;render()})}
function filterDays(){state.query=document.getElementById('search')?.value||'';state.service=document.getElementById('service-filter')?.value||'';state.status=document.getElementById('status-filter')?.value||'';const q=state.query.toLowerCase();state.filteredDays=currentWorklog().days.filter(d=>{const hay=[d.title,d.track,...d.services,...d.knowledge,...d.practice,...d.takeaways].join(' ').toLowerCase();return (!q||hay.includes(q))&&(!state.service||d.services.includes(state.service))&&(!state.status||d.status===state.status)});render()}
function resetFilters(){state.query='';state.service='';state.status='';state.filteredDays=currentWorklog().days;render();showToast(translate('daily.resetFilters'))}
function showToast(text){const el=document.querySelector('#toast');el.textContent=text;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1700)}
document.querySelectorAll('.nav-item:not(.nav-parent)').forEach(item=>item.addEventListener('click',()=>{state.section=item.dataset.section;state.detailId=null;state.workshopChapter=null;state.menuOpen=false;state.eventMenuOpen=false;state.workshopMenuOpen=false;state.week=1;state.query='';state.service='';state.status='';state.filteredDays=currentWorklog().days;render();document.querySelector('#sidebar')?.classList.remove('open');document.querySelector('#mobile-backdrop')?.classList.remove('open')}));
document.querySelector('#daily-log-nav-group .nav-parent')?.addEventListener('click',()=>{state.menuOpen=!state.menuOpen;state.eventMenuOpen=false;state.workshopMenuOpen=false;state.workshopChapter=null;state.detailId=null;state.section='daily-log';render()});
document.querySelector('#event-nav-group .nav-parent')?.addEventListener('click',()=>{state.eventMenuOpen=!state.eventMenuOpen;state.menuOpen=false;state.workshopMenuOpen=false;state.workshopChapter=null;state.detailId=null;state.section='event';render()});
document.querySelector('#workshop-nav-group .nav-parent')?.addEventListener('click',()=>{state.workshopMenuOpen=!state.workshopMenuOpen;state.menuOpen=false;state.eventMenuOpen=false;state.workshopChapter=null;state.section='workshop';render()});
document.querySelectorAll('[data-week-menu]').forEach(item=>item.addEventListener('click',()=>{state.week=Number(item.dataset.weekMenu);state.section='daily-log';state.menuOpen=true;state.eventMenuOpen=false;state.workshopMenuOpen=false;state.workshopChapter=null;state.filteredDays=currentWorklog().days;render()}));
document.querySelectorAll('[data-event-id]').forEach(item=>item.addEventListener('click',()=>{state.eventId=Number(item.dataset.eventId);state.section='event';state.eventMenuOpen=true;state.menuOpen=false;state.workshopMenuOpen=false;state.workshopChapter=null;state.detailId=null;render();document.querySelector('#sidebar')?.classList.remove('open');document.querySelector('#mobile-backdrop')?.classList.remove('open')}));
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>{if(setLanguage(button.dataset.language)){state.query='';state.service='';state.status='';state.filteredDays=currentWorklog().days;render()}else showToast(translate('language.pending'))}));

(function setupShell(){document.querySelector('#menu-toggle').onclick=()=>{document.querySelector('#sidebar').classList.add('open');document.querySelector('#mobile-backdrop').classList.add('open')};document.querySelector('#sidebar-close').onclick=document.querySelector('#mobile-backdrop').onclick=()=>{document.querySelector('#sidebar').classList.remove('open');document.querySelector('#mobile-backdrop').classList.remove('open')};document.querySelector('#source-link').onclick=()=>window.open(worklog.meta.source.url,'_blank','noopener');document.querySelector('#back-top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});window.addEventListener('scroll',()=>document.querySelector('#back-top').classList.toggle('visible',scrollY>500));})();

readEventUrl();
render();

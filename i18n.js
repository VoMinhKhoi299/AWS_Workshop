const LANGUAGE_STORAGE_KEY = 'aws-worklog-language';

export const ENGLISH_TRANSLATION_COMPLETE = true;

const messages = {
  vi: {
    'language.label': 'Ngôn ngữ',
    'language.status': 'Có thể chuyển sang tiếng Anh.',
    'language.pending': 'Chuyển sang tiếng Anh',
    'shell.closeMenu': 'Đóng menu',
    'shell.openMenu': 'Mở menu',
    'shell.mainNavigation': 'Điều hướng chính',
    'shell.source': 'Nguồn ↗',
    'shell.backToTop': 'Về đầu trang',
    'nav.overview': 'Overview',
    'nav.dailyWorklog': 'DailyWorklog',
    'nav.events': 'Tham gia sự kiện',
    'nav.blogs': 'Các bài Blog kỹ thuật',
    'nav.proposal': 'Proposal',
    'nav.workshop': 'Workshop',
    'nav.selfEvaluation': 'Tự đánh giá',
    'nav.sharingFeedback': 'Sharing and Feedback',
    'nav.week.1': 'Tuần 01',
    'nav.week.2': 'Tuần 02',
    'nav.week.3': 'Tuần 03',
    'nav.week.4': 'Tuần 04',
    'nav.week.5': 'Tuần 05',
    'nav.week.6': 'Tuần 06',
    'nav.week.7': 'Tuần 07',
    'nav.week.8': 'Tuần 08',
    'nav.week.9': 'Tuần 09',
    'nav.week.10': 'Tuần 10',
    'nav.week.11': 'Tuần 11',
    'nav.week.12': 'Tuần 12',
    'nav.event.1': 'AWS Cloud and AI Day Hanoi 2026',
    'nav.event.2': 'Internal Knowledge Sharing – AWS CloudOps',
    'nav.event.3': 'AI Agents – From Assistance to Autonomy',
    'nav.chapter.5.1': '5.1. Tổng quan & ADR 005',
    'nav.chapter.5.2': '5.2. Chuẩn bị môi trường',
    'nav.chapter.5.3': '5.3. Khởi tạo Iceberg',
    'nav.chapter.5.4': '5.4. Bronze & Staging',
    'nav.chapter.5.5': '5.5. Silver & MERGE',
    'nav.chapter.5.6': '5.6. Gold & bảo trì',
    'nav.chapter.5.7': '5.7. Masking & BI',
    'nav.chapter.5.8': '5.8. AWS CDK',
    'nav.chapter.5.9': '5.9. Kiểm thử',
    'nav.chapter.5.10': '5.10. Chi phí',
    'nav.chapter.5.11': '5.11. Dọn dẹp',
    'overview.eyebrow': 'Hành trình AWS CloudJourney trong FCAJ 2026',
    'overview.title': 'Giới thiệu',
    'overview.titleEmphasis': 'thực tập sinh',
    'overview.lede': 'Personal learning record và báo cáo thực tập Data Engineering tại AWS Vietnam, chương trình First Cloud AI Journey.',
    'overview.openWorklog': 'Mở DailyWorklog',
    'overview.internshipPeriod': 'Thời gian thực tập',
    'overview.dateConnector': 'đến',
    'overview.regionDescription': 'Data Engineering tại AWS Region ap-southeast-1',
    'overview.avatarAlt': 'Ảnh đại diện Võ Minh Khôi',
    'overview.profileTitle': 'Hồ sơ thực tập',
    'overview.fullName': 'Họ và tên',
    'overview.studentId': 'MSSV',
    'overview.class': 'Lớp',
    'overview.phone': 'Số điện thoại',
    'overview.email': 'Email',
    'overview.university': 'Trường',
    'overview.program': 'Ngành / Chương trình',
    'overview.companyProgram': 'Công ty / Chương trình',
    'overview.position': 'Vị trí thực tập',
    'overview.location': 'Địa điểm thực tập',
    'overview.universityValue': 'Đại học Sư phạm Kỹ thuật TP.HCM (HCMUTE), Khoa Công Nghệ Thông Tin',
    'overview.positionValue': 'Thực tập sinh Data Engineering',
    'overview.locationValue': 'Bitexco Financial Tower, TP.HCM',
    'overview.awsRegion': 'AWS Region',
    'overview.linkedin': 'LinkedIn',
    'overview.relatedLinks': 'Liên kết tham khảo',
    'overview.githubWorkshop': 'GitHub Workshop',
    'overview.workshopTemplate': 'Workshop Template',
    'overview.awsStudyGroup': 'AWS Study Group',
    'daily.week': 'Tuần',
    'daily.day': 'Ngày',
    'daily.empty': 'Không tìm thấy nội dung.',
    'daily.date': 'Ngày',
    'daily.content': 'Nội dung',
    'daily.services': 'Dịch vụ AWS',
    'daily.labDocuments': 'Lab / tài liệu',
    'daily.notes': 'Ghi chú',
    'daily.readNotes': 'Chi tiết',
    'daily.noteDate': 'Ghi chú ngày',
    'daily.close': 'Đóng',
    'daily.knowledge': 'Kiến thức',
    'daily.practice': 'Thực hành',
    'daily.takeaways': 'Rút ra',
    'daily.cleanup': 'Cleanup',
    'daily.sourceNotes': 'Ghi chú nguồn',
    'daily.backToLog': '← Quay lại nhật ký',
    'daily.previous': '← Ngày trước',
    'daily.next': 'Ngày tiếp theo →',
    'daily.awsServices': 'Dịch vụ AWS',
    'daily.labLinks': 'Liên kết Lab',
    'daily.resetFilters': 'Đã xóa bộ lọc',
    'daily.status.planned': 'Planned',
    'daily.status.inProgress': 'In progress',
    'daily.status.completed': 'Completed',
    'weekday.sun': 'Chủ Nhật',
    'weekday.mon': 'Thứ 2',
    'weekday.tue': 'Thứ 3',
    'weekday.wed': 'Thứ 4',
    'weekday.thu': 'Thứ 5',
    'weekday.fri': 'Thứ 6',
    'weekday.sat': 'Thứ 7'
  },
  en: {
    'language.label': 'Language',
    'language.status': 'English is available.',
    'language.pending': 'Switch to English',
    'shell.closeMenu': 'Close menu',
    'shell.openMenu': 'Open menu',
    'shell.mainNavigation': 'Main navigation',
    'shell.source': 'Source ↗',
    'shell.backToTop': 'Back to top',
    'nav.overview': 'Overview',
    'nav.dailyWorklog': 'DailyWorklog',
    'nav.events': 'Events',
    'nav.blogs': 'Technical Blogs',
    'nav.proposal': 'Proposal',
    'nav.workshop': 'Workshop',
    'nav.selfEvaluation': 'Self-evaluation',
    'nav.sharingFeedback': 'Sharing and Feedback',
    'nav.week.1': 'Week 01',
    'nav.week.2': 'Week 02',
    'nav.week.3': 'Week 03',
    'nav.week.4': 'Week 04',
    'nav.week.5': 'Week 05',
    'nav.week.6': 'Week 06',
    'nav.week.7': 'Week 07',
    'nav.week.8': 'Week 08',
    'nav.week.9': 'Week 09',
    'nav.week.10': 'Week 10',
    'nav.week.11': 'Week 11',
    'nav.week.12': 'Week 12',
    'nav.event.1': 'AWS Cloud and AI Day Hanoi 2026',
    'nav.event.2': 'Internal Knowledge Sharing – AWS CloudOps',
    'nav.event.3': 'AI Agents – From Assistance to Autonomy',
    'nav.chapter.5.1': '5.1. Overview & ADR 005',
    'nav.chapter.5.2': '5.2. Environment Setup',
    'nav.chapter.5.3': '5.3. Iceberg Initialization',
    'nav.chapter.5.4': '5.4. Bronze & Staging',
    'nav.chapter.5.5': '5.5. Silver & MERGE',
    'nav.chapter.5.6': '5.6. Gold & Maintenance',
    'nav.chapter.5.7': '5.7. Masking & BI',
    'nav.chapter.5.8': '5.8. AWS CDK',
    'nav.chapter.5.9': '5.9. Testing',
    'nav.chapter.5.10': '5.10. Costs',
    'nav.chapter.5.11': '5.11. Cleanup',
    'overview.eyebrow': 'AWS CloudJourney at FCAJ 2026',
    'overview.title': 'Meet the',
    'overview.titleEmphasis': 'intern',
    'overview.lede': 'A personal learning record and internship report documenting Data Engineering at AWS Vietnam through the First Cloud AI Journey (FCAJ) program.',
    'overview.openWorklog': 'Open DailyWorklog',
    'overview.internshipPeriod': 'Internship period',
    'overview.dateConnector': 'to',
    'overview.regionDescription': 'Data Engineering in AWS Region ap-southeast-1',
    'overview.avatarAlt': 'Portrait of Võ Minh Khôi',
    'overview.profileTitle': 'Internship Profile',
    'overview.fullName': 'Full name',
    'overview.studentId': 'Student ID',
    'overview.class': 'Class',
    'overview.phone': 'Phone',
    'overview.email': 'Email',
    'overview.university': 'University',
    'overview.program': 'Major / Program',
    'overview.companyProgram': 'Company / Program',
    'overview.position': 'Internship position',
    'overview.location': 'Internship location',
    'overview.universityValue': 'Ho Chi Minh City University of Technology and Education (HCMUTE), Faculty of Information Technology',
    'overview.positionValue': 'Data Engineering Intern',
    'overview.locationValue': 'Bitexco Financial Tower, Ho Chi Minh City',
    'overview.awsRegion': 'AWS Region',
    'overview.linkedin': 'LinkedIn',
    'overview.relatedLinks': 'Related Links',
    'overview.githubWorkshop': 'Workshop repository',
    'overview.workshopTemplate': 'Workshop Template',
    'overview.awsStudyGroup': 'AWS Study Group',
    'daily.week': 'Week',
    'daily.day': 'Day',
    'daily.empty': 'No matching entries were found.',
    'daily.date': 'Date',
    'daily.content': 'Activity',
    'daily.services': 'AWS services',
    'daily.labDocuments': 'Lab / resources',
    'daily.notes': 'Notes',
    'daily.readNotes': 'Details',
    'daily.noteDate': 'Notes for',
    'daily.close': 'Close',
    'daily.knowledge': 'Knowledge',
    'daily.practice': 'Practice',
    'daily.takeaways': 'Key takeaways',
    'daily.cleanup': 'Cleanup',
    'daily.sourceNotes': 'Source notes',
    'daily.backToLog': '← Back to daily log',
    'daily.previous': '← Previous day',
    'daily.next': 'Next day →',
    'daily.awsServices': 'AWS services',
    'daily.labLinks': 'Lab links',
    'daily.resetFilters': 'Filters reset',
    'daily.status.planned': 'Planned',
    'daily.status.inProgress': 'In progress',
    'daily.status.completed': 'Completed',
    'weekday.sun': 'Sunday',
    'weekday.mon': 'Monday',
    'weekday.tue': 'Tuesday',
    'weekday.wed': 'Wednesday',
    'weekday.thu': 'Thursday',
    'weekday.fri': 'Friday',
    'weekday.sat': 'Saturday'
  }
};

function isSupportedLanguage(language) {
  return language === 'vi' || language === 'en';
}

function readSavedLanguage() {
  try {
    const savedLanguage = globalThis.localStorage?.getItem(LANGUAGE_STORAGE_KEY);
    return savedLanguage === 'en' && ENGLISH_TRANSLATION_COMPLETE ? 'en' : 'vi';
  } catch (error) {
    console.error('Unable to read the saved language preference.', error);
    return 'vi';
  }
}

let currentLanguage = readSavedLanguage();

export function getLanguage() {
  return currentLanguage;
}

export function setLanguage(language) {
  if (!isSupportedLanguage(language)) {
    throw new RangeError(`Unsupported language: ${language}`);
  }
  if (language === 'en' && !ENGLISH_TRANSLATION_COMPLETE) return false;

  currentLanguage = language;
  document.documentElement.lang = language;
  try {
    globalThis.localStorage?.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch (error) {
    console.error('Unable to save the language preference.', error);
  }
  return true;
}

export function translateFor(language, key) {
  if (!isSupportedLanguage(language)) {
    throw new RangeError(`Unsupported language: ${language}`);
  }
  const message = messages[language][key];
  if (typeof message !== 'string') {
    throw new Error(`Missing ${language} translation for "${key}".`);
  }
  return message;
}

export function translate(key) {
  return translateFor(currentLanguage, key);
}

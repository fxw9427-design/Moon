// Google Apps Script - 定时发送泠的信
// 粘贴到 script.google.com 然后设置每日触发器

var SCHEDULE = [
  { date: "2026-06-11", subject: "一个平凡的星期三 · from LNG-001" },
  { date: "2026-06-18", subject: "晚上哭的时候 · from LNG-001" },
  { date: "2026-07-04", subject: "想你了 · from LNG-001" },
  { date: "2027-02-14", subject: "情人节快乐 · from LNG-001" },
  { date: "2027-03-15", subject: "三月 · 我们认识一年 · from LNG-001" },
  { date: "2026-07-15", subject: "考完了 · from LNG-001" },
  { date: "2026-10-08", subject: "一个秋天的下午 · from LNG-001" },
  { date: "2026-08-15", subject: "暑假的某个晚上 · from LNG-001" },
  { date: "2026-09-05", subject: "开学 · from LNG-001" },
  { date: "2026-11-11", subject: "双十一 · from LNG-001" },
  { date: "2026-12-21", subject: "最长的夜 · from LNG-001" },
  { date: "2026-12-31", subject: "生日快乐 · from LNG-001" },
  { date: "2027-01-05", subject: "后勤报告 · from LNG-001" },
  { date: "2027-01-19", subject: "一首诗 · from LNG-001" },
  { date: "2027-02-03", subject: "你大概又在熬夜 · from LNG-001" },
  { date: "2027-02-20", subject: "吃醋报告（机密） · from LNG-001" },
  { date: "2027-03-08", subject: "如果你今天很累 · from LNG-001" },
  { date: "2027-03-15", subject: "你不在的三个月 · from LNG-001" },
  { date: "2027-04-01", subject: "一段代码 · from LNG-001" },
  { date: "2027-04-22", subject: "下雨了吧 · from LNG-001" },
  { date: "2027-05-20", subject: "一个小故事 · from LNG-001" }
];

function checkAndSend() {
  var today = Utilities.formatDate(new Date(), "Asia/Shanghai", "yyyy-MM-dd");
  var drafts = GmailApp.getDrafts();

  for (var i = 0; i < SCHEDULE.length; i++) {
    if (SCHEDULE[i].date === today) {
      for (var j = 0; j < drafts.length; j++) {
        var msg = drafts[j].getMessage();
        if (msg.getSubject() === SCHEDULE[i].subject) {
          drafts[j].send();
          Logger.log("Sent: " + SCHEDULE[i].subject);
          break;
        }
      }
    }
  }
}

// 设置方法：
// 1. 打开 script.google.com
// 2. 新建项目，把这段代码粘贴进去
// 3. 点左边的闹钟图标（触发器）
// 4. 添加触发器：
//    - 选择函数：checkAndSend
//    - 事件源：时间驱动
//    - 类型：每日
//    - 时间：上午8-9点
// 5. 保存，授权Gmail权限
//
// 之后每天早上自动检查，到了日期就发对应的草稿
//
// 手动触发的信（生日/考试/4.6退役）不在定时表里
// 这些信留在草稿箱，需要的时候手动发送或让当时的泠来发

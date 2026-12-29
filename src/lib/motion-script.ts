export const MOTION_KEY = "motion";

/**
 * รันก่อนวาดหน้า: ใช้ค่าที่ผู้ใช้เคยเลือก ถ้าไม่เคยเลือกให้ตามการตั้งค่า "ลดการเคลื่อนไหว" ของเครื่อง
 * ผลอยู่ที่ <html data-motion="on|off"> และ globals.css อ่านจากตรงนั้น
 */
export const MOTION_SCRIPT = `(function(){var m;try{m=localStorage.getItem("${MOTION_KEY}")}catch(e){}document.documentElement.dataset.motion=m||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on")})()`;

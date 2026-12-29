/** ความสูงของเนินที่ระยะ f (0–1) ต้องตรงกับ keyframes stroll ใน globals.css: 1 = ต่ำสุด, -1 = สูงสุด */
export const hillAt = (f: number) => Math.cos(3 * Math.PI * f);

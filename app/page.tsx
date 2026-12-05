
export default function Home() {
  const sections = [
    "إدارة المبيعات",
    "إدارة الصيانة",
    "إدارة المخزون",
    "إدارة الموظفين",
    "المصروفات والأرباح",
    "التقارير والحسابات",
  ];

  return (
    <main style={{
      direction: "rtl",
      padding: 20,
      fontFamily: "Arial",
      color: "#172554"
    }}>
      <h1 style={{ color: "#0b2d52" }}>
        بكيل فون
      </h1>

      <p>نظام إدارة المحل والورشة</p>

      <h2>لوحة التحكم</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 12
      }}>
        {sections.map((item) => (
          <div key={item} style={{
            background: "#fff",
            padding: 22,
            borderRadius: 12,
            border: "1px solid #dbeafe"
          }}>
            <h3>{item}</h3>
            <p>إدارة ومتابعة البيانات</p>
          </div>
        ))}
      </div>
    </main>
  );
}
